/* Count rectangles only. No GLES or GPU work is measured. */
#include <assert.h>
#include <stdio.h>
#include <string.h>
#include "holomorphic_divisor.h"
#define MAX_FACTORS 32
#define GL_SCISSOR_TEST 1
#define GL_TRIANGLES 4
enum placement_kind { PLACEMENT_ZERO, PLACEMENT_POLE };
struct engine {
    int width, height, numeric_output_location, zero_count, pole_count;
    float zoom, zero_positions[32][2], pole_positions[32][2], remote_pole_positions[24][2], holomorphic_coefficients[5][2];
    enum placement_kind placement_kind;
};
static int draws, covered, total, repeated, maximum;
static int left, bottom, width, height, confined, mode;
static unsigned char marked[1600][720];
static void glDisable(int flag) { assert(flag == GL_SCISSOR_TEST); confined = 0; }
static void glEnable(int flag) { assert(flag == GL_SCISSOR_TEST); confined = 1; }
static void glUniform1i(int location, int value) { assert(location == 0); mode = value; }
static void glScissor(int x, int y, int w, int h) { left = x; bottom = y; width = w; height = h; }
static void glDrawArrays(int kind, int start, int count) {
    assert(kind == GL_TRIANGLES && !start && count == 3);
    if (!confined) { assert(mode == 4); return; }
    assert(!mode);
    ++draws;
    for (int y = bottom; y < bottom + height; ++y)
        for (int x = left; x < left + width; ++x) {
            ++total;
            int depth = ++marked[y][x];
            if (depth > maximum) maximum = depth;
            if (depth == 1) ++covered;
            else ++repeated;
        }
}
#include "regions.inc"
static void audit(int scenario) {
    struct engine e = { .width = 192, .height = 128 };
    draws = total = covered = maximum = repeated = 0;
    memset(marked, 0, sizeof marked);
    if (scenario >= 12) { e.width = 720; e.height = 1600; }
    assert(holo_overlay_pose(&e, scenario));
    if (scenario == 12) {
        e.zero_count = e.pole_count = 32;
        memset(e.zero_positions, 0, sizeof e.zero_positions);
        memset(e.pole_positions, 0, sizeof e.pole_positions);
    }
    if (scenario == 13) {
        e.zero_positions[0][0] = -0.34f;
        e.zero_positions[0][1] = 0.0f;
        e.pole_positions[0][0] = 0.34f;
        e.pole_positions[0][1] = 0.0f;
    }
    draw_checked_scene(&e, true);
    printf("%d\t%d\t%d\t%d\t%d\t%d\t%d\t%d\n", scenario, e.width, e.height, draws, total, covered, repeated, maximum);
}
int main(void) {
    puts("scenario\twidth\theight\tscissors\tcovered_total\tunique\trepeated\tmax_depth");
    for (int i = 0; i < 14; ++i) audit(i);
}
