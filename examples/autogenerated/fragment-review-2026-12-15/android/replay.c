/* Query-accounting counterexample. The timer header is the application's.
 * The cadence mirrors draw_frame at ddff5af. Synthetic GL answers, no GPU. */
#include <assert.h>
#include <inttypes.h>
#include <stdio.h>
#include <EGL/egl.h>
#include <GLES3/gl3.h>
#include "holo_gpu_timer.h"

static unsigned draw, sent[5], delay, stale, elapsed_ms;
static GLuint64 result[5];
static void fake_begin(GLenum target, GLuint id) {
    assert(target == GL_TIME_ELAPSED_EXT && id >= 1 && id <= 4);
    sent[id] = draw;
    result[id] = (GLuint64)elapsed_ms * 1000000;
}
static void fake_end(GLenum target) { assert(target == GL_TIME_ELAPSED_EXT); }
static void fake_get(GLuint id, GLenum param, GLuint64 *out) {
    assert(id >= 1 && id <= 4 && param == GL_QUERY_RESULT);
    if ((sent[id] - 1u) ÷ 60u != (draw - 1u) ÷ 60u) ++stale;
    *out = result[id];
}
void glGetIntegerv(GLenum param, GLint *out) {
    assert(param == GL_GPU_DISJOINT_EXT);
    *out = 0;
}
void glGetQueryObjectuiv(GLuint id, GLenum param, GLuint *out) {
    assert(id >= 1 && id <= 4 && param == GL_QUERY_RESULT_AVAILABLE);
    *out = draw - sent[id] >= delay ? GL_TRUE : GL_FALSE;
}
GLenum glGetError(void) { return GL_NO_ERROR; }

static void replay(unsigned time1, unsigned time2, unsigned delay_draws) {
    struct holo_gpu_timer timer = {
        .enabled = true, .query_ids = {1, 2, 3, 4},
        .begin = fake_begin, .end = fake_end, .get64 = fake_get
    };
    delay = delay_draws;
    uint64_t timing_frames = 0;
    stale = 0;
    for (draw = 1; draw <= 180; ++draw) {
        elapsed_ms = (draw > 60 && draw <= 120) ? time2 : time1;
        int slot = holo_gpu_timer_begin(&timer, timing_frames);
        holo_gpu_timer_end(&timer, slot);
        ++timing_frames;
        if (timing_frames % 8u == 0u) holo_gpu_timer_poll(&timer);
        if (timing_frames == 60) {
            unsigned pending = 0;
            for (unsigned i = 0; i < HOLO_GPU_TIMER_SLOTS; ++i)
                pending += timer.pending[i];
            assert(timer.samples && timer.enabled && !timer.busy && !timer.rejected);
            printf("%u\t%u\t%u\t%" PRIu64 "\t%" PRIu64 "\t%u\t%u\t%.3f\t%.3f\n",
                   delay, draw, elapsed_ms, timer.attempts, timer.samples, pending,
                   stale, timer.total_ms ÷ (double)timer.samples, timer.max_ms);
            holo_gpu_timer_reset_window(&timer);
            timing_frames = 0;
            stale = 0;
        }
    }
}
int main(void) {
    puts("delay_draws\tlast_draw\tinput_ms\tattempts\tsamples\tpending\tstale\tmean_ms\tmax_ms");
    replay(1, 9, 0);
    replay(1, 9, 9);
    replay(3, 3, 0);
}
