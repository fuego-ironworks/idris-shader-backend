static void run_large_q_probes(
    struct engine *engine, GLuint texture, GLuint color_texture
) {
    static const float coefficients[5][2] = {
        {3.0f, 0.0f}, {0.0f, 0.0f}, {0.0f, 0.0f},
        {0.0f, 0.0f}, {0.0f, 0.0f}
    };
    static const char *case_names[] = {"baseline", "pair"};
    int raw_samples = 0, precolor_samples = 0, color_samples = 0;
    bool valid = true;
    glUniform2fv(engine->holomorphic_coefficients_location, 5, &coefficients[0][0]);
    glUniform2f(engine->numeric_point_location, 1000.0f, 1000.0f);
    glUniform1f(engine->zoom_location, 1.0f);
    for (int case_index = 0; case_index < 2; ++case_index) {
        const char *name = case_names[case_index];
        float zeros[32][2] = {{0}}, poles[32][2] = {{0}};
        float remotes[HOLOMORPHIC_REMOTE_POLE_COUNT][2] = {{0}};
        int count = case_index;
        poles[0][0] = 0.04f;
        struct holomorphic_divisor divisor;
        if (!holomorphic_divisor_reduce_positions(
                &divisor, count, zeros, count, poles, 0, remotes)) {
            valid = false;
            break;
        }
        LOGI("HOLO_GPU_LARGE_Q_CASE case=%s point_x=1000 point_y=1000 coefficient_count=5 zero_count=%d pole_count=%d remote_count=0 factor_count=%d time=0 zoom=1",
            name, count, count, divisor.count);
        for (int index = 0; index < 5; ++index)
            LOGI("HOLO_GPU_LARGE_Q_COEFFICIENT case=%s index=%d real=%.9g imag=%.9g",
                name, index, coefficients[index][0], coefficients[index][1]);
        for (int index = 0; index < count; ++index) {
            LOGI("HOLO_GPU_LARGE_Q_INPUT case=%s kind=zero index=%d x=%.9g y=%.9g",
                name, index, zeros[index][0], zeros[index][1]);
            LOGI("HOLO_GPU_LARGE_Q_INPUT case=%s kind=pole index=%d x=%.9g y=%.9g",
                name, index, poles[index][0], poles[index][1]);
        }
        for (int index = 0; index < divisor.count; ++index)
            LOGI("HOLO_GPU_LARGE_Q_FACTOR case=%s index=%d x=%.9g y=%.9g order=%.9g",
                name, index, divisor.factors[index][0],
                divisor.factors[index][1], divisor.factors[index][2]);
        glUniform1i(engine->zero_count_location, count);
        glUniform1i(engine->pole_count_location, count);
        glUniform2fv(engine->zero_positions_location, 32, &zeros[0][0]);
        glUniform2fv(engine->pole_positions_location, 32, &poles[0][0]);
        glUniform2fv(engine->remote_pole_positions_location,
            HOLOMORPHIC_REMOTE_POLE_COUNT, &remotes[0][0]);
        glUniform1i(engine->divisor_count_location, divisor.count);
        glUniform3fv(engine->divisor_factors_location, divisor.count, &divisor.factors[0][0]);

        glFramebufferTexture2D(GL_FRAMEBUFFER, GL_COLOR_ATTACHMENT0, GL_TEXTURE_2D, texture, 0);
        GLenum float_status = glCheckFramebufferStatus(GL_FRAMEBUFFER);
        const GLfloat missing[4] = {NAN, NAN, -12345.0f, -12345.0f};
        for (int mode_index = 0; mode_index < 2; ++mode_index) {
            int mode = mode_index == 0 ? 1 : 3;
            glUniform1i(engine->numeric_output_location, mode);
            glClearBufferfv(GL_COLOR, 0, missing);
            double start = monotonic_seconds();
            glDrawArrays(GL_TRIANGLES, 0, 3);
            GLfloat result[4] = {NAN, NAN, -12345.0f, -12345.0f};
            glReadPixels(0, 0, 1, 1, GL_RGBA, GL_FLOAT, result);
            GLenum error = glGetError();
            double readback_cpu_ms = (monotonic_seconds() - start) * 1000.0;
            float expected_marker = mode == 1 && case_index == 1 ? 0.0f : 1.0f;
            bool sample_valid = float_status == GL_FRAMEBUFFER_COMPLETE && error == GL_NO_ERROR &&
                isfinite(result[0]) && isfinite(result[1]) && result[2] == 0.0f &&
                result[3] == expected_marker;
            if (mode == 1) {
                /* This is an execution/domain guard, not the numerical oracle.
                 * AICI independently checks the actual q and retained delta. */
                sample_valid = sample_valid && fabsf(result[0] - 1000.0f) < 1.0f &&
                    fabsf(result[1] - 1000.0f) < 1.0f;
                LOGI("HOLO_GPU_LARGE_Q_RAW case=%s output_mode=1 phase=%.9g log_modulus=%.9g singular_order=%.9g produced=%.9g gl_error=%u framebuffer_status=%u framebuffer_format=RGBA32F conversion=glReadPixels readback_cpu_ms=%.9g",
                    name, result[0], result[1], result[2], result[3],
                    (unsigned int)error, (unsigned int)float_status, readback_cpu_ms);
                if (sample_valid) ++raw_samples;
            } else {
                LOGI("HOLO_GPU_LARGE_Q_PRECOLOR case=%s output_mode=3 phase=%.9g log_modulus=%.9g singular_order=%.9g produced=%.9g gl_error=%u framebuffer_status=%u framebuffer_format=RGBA32F conversion=glReadPixels readback_cpu_ms=%.9g",
                    name, result[0], result[1], result[2], result[3],
                    (unsigned int)error, (unsigned int)float_status, readback_cpu_ms);
                if (sample_valid) ++precolor_samples;
            }
            valid = valid && sample_valid;
        }
        glFramebufferTexture2D(GL_FRAMEBUFFER, GL_COLOR_ATTACHMENT0, GL_TEXTURE_2D, color_texture, 0);
        GLenum color_status = glCheckFramebufferStatus(GL_FRAMEBUFFER);
        glUniform1i(engine->numeric_output_location, 2);
        const GLfloat missing_color[4] = {0.0f, 0.0f, 0.0f, 0.0f};
        glClearBufferfv(GL_COLOR, 0, missing_color);
        glDrawArrays(GL_TRIANGLES, 0, 3);
        GLubyte color[4] = {0, 0, 0, 0};
        glReadPixels(0, 0, 1, 1, GL_RGBA, GL_UNSIGNED_BYTE, color);
        GLenum color_error = glGetError();
        bool color_valid = color_status == GL_FRAMEBUFFER_COMPLETE &&
            color_error == GL_NO_ERROR && color[3] == 255;
        LOGI("HOLO_GPU_LARGE_Q_COLOR case=%s output_mode=2 red=%u green=%u blue=%u alpha=%u produced=%d gl_error=%u framebuffer_status=%u framebuffer_format=RGBA8 conversion=glReadPixels dither=disabled",
            name, color[0], color[1], color[2], color[3], color_valid ? 1 : 0,
            (unsigned int)color_error, (unsigned int)color_status);
        if (color_valid) ++color_samples;
        valid = valid && color_valid;
    }
    glFramebufferTexture2D(GL_FRAMEBUFFER, GL_COLOR_ATTACHMENT0, GL_TEXTURE_2D, texture, 0);
    glUniform1i(engine->numeric_output_location, 1);
    LOGI("HOLO_GPU_LARGE_Q_OUTPUT status=%s raw_samples=%d precolor_samples=%d color_samples=%d expected_cases=2 raw_pair_domain=RANGE_REJECTED_UNQUALIFIED reference_acceptance=NOT_RUN",
        valid && raw_samples == 2 && precolor_samples == 2 && color_samples == 2 ? "OUTPUT_READY" : "FAIL",
        raw_samples, precolor_samples, color_samples);
}
static void run_numeric_probes(struct engine *engine) {
    if (!HOLOMORPHIC_REQUIRE_GENERATED_SHADER) {
        LOGI("HOLO_GPU_NUMERIC status=NOT_RUN reason=legacy-mode");
        LOGI("HOLO_GPU_LARGE_Q_OUTPUT status=NOT_RUN reason=legacy-mode");
        return;
    }
    const char *extensions = (const char *)glGetString(GL_EXTENSIONS);
    if (extensions == NULL || strstr(extensions, "GL_EXT_color_buffer_float") == NULL) {
        LOGI("HOLO_GPU_NUMERIC status=NOT_RUN reason=unsupported-float-color-buffer");
        LOGI("HOLO_GPU_LARGE_Q_OUTPUT status=NOT_RUN reason=unsupported-float-color-buffer");
        return;
    }
    GLint previous_framebuffer = 0, viewport[4] = {0};
    glGetIntegerv(GL_FRAMEBUFFER_BINDING, &previous_framebuffer);
    glGetIntegerv(GL_VIEWPORT, viewport);
    GLuint framebuffer = 0, texture = 0, color_texture = 0;
    glGenFramebuffers(1, &framebuffer);
    glGenTextures(1, &texture);
    glBindTexture(GL_TEXTURE_2D, texture);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MIN_FILTER, GL_NEAREST);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MAG_FILTER, GL_NEAREST);
    glTexImage2D(GL_TEXTURE_2D, 0, GL_RGBA32F, 1, 1, 0, GL_RGBA, GL_FLOAT, NULL);
    glGenTextures(1, &color_texture);
    glBindTexture(GL_TEXTURE_2D, color_texture);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MIN_FILTER, GL_NEAREST);
    glTexParameteri(GL_TEXTURE_2D, GL_TEXTURE_MAG_FILTER, GL_NEAREST);
    glTexImage2D(GL_TEXTURE_2D, 0, GL_RGBA8, 1, 1, 0, GL_RGBA, GL_UNSIGNED_BYTE, NULL);
    glBindFramebuffer(GL_FRAMEBUFFER, framebuffer);
    glFramebufferTexture2D(GL_FRAMEBUFFER, GL_COLOR_ATTACHMENT0, GL_TEXTURE_2D, texture, 0);
    if (glCheckFramebufferStatus(GL_FRAMEBUFFER) != GL_FRAMEBUFFER_COMPLETE) {
        LOGI("HOLO_GPU_NUMERIC status=NOT_RUN reason=incomplete-float-framebuffer");
        LOGI("HOLO_GPU_LARGE_Q_OUTPUT status=NOT_RUN reason=incomplete-float-framebuffer");
        glBindFramebuffer(GL_FRAMEBUFFER, (GLuint)previous_framebuffer);
        glDeleteFramebuffers(1, &framebuffer);
        glDeleteTextures(1, &texture);
        glDeleteTextures(1, &color_texture);
        return;
    }
    static const float coefficients[5][2] = {
        {0.125f,-0.0625f}, {-0.03125f,0.015625f}, {0.0078125f,0.00390625f},
        {-0.001953125f,0.0009765625f}, {0.00048828125f,-0.000244140625f}
    };
    static const float points[4][2] = {
        {0.125f,0.1875f}, {0.25f,-0.375f}, {-0.75f,-0.5f}, {0.3125f,-0.40625f}
    };
    static const char *case_names[] = {
        "one_exact", "one_displaced", "24_exact", "24_displaced", "multiplicity",
        "moving0", "moving7_5", "moving7_5_zoom", "24_displaced_large", "24_displaced_small"
    };
    GLboolean previous_dither = glIsEnabled(GL_DITHER);
    glDisable(GL_DITHER);
    glViewport(0, 0, 1, 1);
    glUseProgram(engine->program);
    glBindVertexArray(engine->vao);
    glUniform1i(engine->numeric_output_location, 1);
    glUniform2f(engine->resolution_location, 1.0f, 1.0f);
    glUniform2fv(engine->holomorphic_coefficients_location, 5, &coefficients[0][0]);
    int produced_samples = 0;
    int produced_color_samples = 0;
    bool valid = true;
    for (int case_index = 0; case_index < 10 && valid; ++case_index) {
        float zeros[32][2] = {{0}}, poles[32][2] = {{0}};
        int zero_count = 1, pole_count = 1, remote_count = 0;
        double time = case_index == 6 || case_index == 7 ? 7.5 : 0.0;
        zeros[0][0] = poles[0][0] = 0.25f;
        zeros[0][1] = poles[0][1] = -0.375f;
        if (case_index == 1) {
            poles[0][0] += 0.0625f; poles[0][1] -= 0.03125f;
        } else if (case_index == 2 || case_index == 3 || case_index >= 8) {
            zero_count = pole_count = 24;
            float scale = case_index == 8 ? 0x1p60f : 0x1p-60f;
            for (int index = 0; index < 24; ++index) {
                zeros[index][0] = case_index >= 8 ? scale * (1.0f + index * 0.0625f) : -0.75f + index * 0.0625f;
                zeros[index][1] = case_index >= 8 ? scale * (-1.0f - index * 0.03125f) : -0.5f + index * 0.03125f;
                poles[index][0] = zeros[index][0] + (case_index == 2 ? 0.0f : (case_index >= 8 ? scale : 1.0f) * 0.015625f);
                poles[index][1] = zeros[index][1] - (case_index == 2 ? 0.0f : (case_index >= 8 ? scale : 1.0f) * 0.0078125f);
            }
        } else if (case_index == 4) {
            zero_count = 3;
            memcpy(zeros[1], zeros[0], sizeof(zeros[0]));
            memcpy(zeros[2], zeros[0], sizeof(zeros[0]));
        } else if (case_index == 5 || case_index == 6 || case_index == 7) {
            zeros[0][0] = -0.34375f; zeros[0][1] = 0.0f;
            poles[0][0] = 0.34375f; poles[0][1] = 0.0f;
            remote_count = 24;
        }
        float remote_positions[HOLOMORPHIC_REMOTE_POLE_COUNT][2] = {{0}};
        for (int index = 0; index < remote_count; ++index) {
            if (!holomorphic_remote_pole(index, time, remote_positions[index])) valid = false;
        }
        struct holomorphic_divisor divisor;
        if (!valid || !holomorphic_divisor_reduce_positions(
                &divisor, zero_count, zeros, pole_count, poles, remote_count, remote_positions)) {
            valid = false;
            break;
        }
        LOGI("HOLO_GPU_CASE case=%s coefficient_count=5 zero_count=%d pole_count=%d remote_count=%d factor_count=%d time=%.9g",
            case_names[case_index], zero_count, pole_count, remote_count, divisor.count, time);
        for (int index = 0; index < 5; ++index)
            LOGI("HOLO_GPU_COEFFICIENT case=%s index=%d real=%.9g imag=%.9g",
                case_names[case_index], index, coefficients[index][0], coefficients[index][1]);
        for (int index = 0; index < zero_count; ++index)
            LOGI("HOLO_GPU_INPUT case=%s kind=zero index=%d x=%.9g y=%.9g",
                case_names[case_index], index, zeros[index][0], zeros[index][1]);
        for (int index = 0; index < pole_count; ++index)
            LOGI("HOLO_GPU_INPUT case=%s kind=pole index=%d x=%.9g y=%.9g",
                case_names[case_index], index, poles[index][0], poles[index][1]);
        for (int index = 0; index < remote_count; ++index) {
            LOGI("HOLO_GPU_INPUT case=%s kind=remote index=%d x=%.9g y=%.9g",
                case_names[case_index], index, remote_positions[index][0], remote_positions[index][1]);
        }
        for (int index = 0; index < divisor.count; ++index)
            LOGI("HOLO_GPU_FACTOR case=%s index=%d x=%.9g y=%.9g order=%.9g",
                case_names[case_index], index, divisor.factors[index][0],
                divisor.factors[index][1], divisor.factors[index][2]);
        glUniform1i(engine->zero_count_location, zero_count);
        glUniform1i(engine->pole_count_location, pole_count);
        glUniform2fv(engine->zero_positions_location, 32, &zeros[0][0]);
        glUniform2fv(engine->pole_positions_location, 32, &poles[0][0]);
        glUniform2fv(engine->remote_pole_positions_location,
            HOLOMORPHIC_REMOTE_POLE_COUNT, &remote_positions[0][0]);
        glUniform1i(engine->divisor_count_location, divisor.count);
        glUniform3fv(engine->divisor_factors_location, divisor.count, &divisor.factors[0][0]);
        int sample_count = case_index >= 8 ? 1 : 4;
        for (int sample = 0; sample < sample_count && valid; ++sample) {
            float point_x = case_index >= 8 ? 0.0f : points[sample][0];
            float point_y = case_index >= 8 ? 0.0f : points[sample][1];
            float zoom = case_index == 7 ? 5.5f : sample == 0 ? 0.5f : sample == 1 ? 1.0f : 3.0f;
            glUniform2f(engine->numeric_point_location, point_x, point_y);
            glUniform1f(engine->zoom_location, zoom);
            const GLfloat missing_sample[4] = {NAN, NAN, NAN, 0.0f};
            glClearBufferfv(GL_COLOR, 0, missing_sample);
            double start = monotonic_seconds();
            glDrawArrays(GL_TRIANGLES, 0, 3);
            GLfloat result[4] = {NAN, NAN, NAN, 0.0f};
            glReadPixels(0, 0, 1, 1, GL_RGBA, GL_FLOAT, result);
            GLenum error = glGetError();
            double readback_cpu_ms = (monotonic_seconds() - start) * 1000.0;
            valid = error == GL_NO_ERROR && isfinite(result[0]) && isfinite(result[1]) &&
                isfinite(result[2]) && result[3] == 1.0f;
            LOGI("HOLO_GPU_MEASURE case=%s sample=%d point_x=%.9g point_y=%.9g time=%.9g zoom=%.9g zero_count=%d pole_count=%d remote_count=%d phase=%.9g log_modulus=%.9g singular_order=%.9g produced=%.9g gl_error=%u readback_cpu_ms=%.9g",
                case_names[case_index], sample, point_x, point_y, time, zoom,
                zero_count, pole_count, remote_count, result[0], result[1], result[2], result[3],
                (unsigned int)error, readback_cpu_ms);
            if (valid) ++produced_samples;
            if (valid) {
                /* The second diagnostic mode is the canonical colour result
                 * before overlays in the exact same selected fragment. The
                 * colour bytes are read from an RGBA8 attachment, never a
                 * separate shader or a reconstruction from the raw numbers. */
                glFramebufferTexture2D(GL_FRAMEBUFFER, GL_COLOR_ATTACHMENT0, GL_TEXTURE_2D, color_texture, 0);
                glUniform1i(engine->numeric_output_location, 2);
                const GLfloat empty_color[4] = {0.0f, 0.0f, 0.0f, 0.0f};
                glClearBufferfv(GL_COLOR, 0, empty_color);
                glDrawArrays(GL_TRIANGLES, 0, 3);
                GLubyte color[4] = {0, 0, 0, 0};
                glReadPixels(0, 0, 1, 1, GL_RGBA, GL_UNSIGNED_BYTE, color);
                GLenum color_error = glGetError();
                valid = color_error == GL_NO_ERROR && color[3] == 255;
                LOGI("HOLO_GPU_COLOR case=%s sample=%d red=%u green=%u blue=%u alpha=%u produced=%d gl_error=%u output_mode=2 framebuffer_format=RGBA8 conversion=glReadPixels",
                    case_names[case_index], sample, color[0], color[1], color[2], color[3],
                    valid ? 1 : 0, (unsigned int)color_error);
                if (valid) ++produced_color_samples;
                glFramebufferTexture2D(GL_FRAMEBUFFER, GL_COLOR_ATTACHMENT0, GL_TEXTURE_2D, texture, 0);
                glUniform1i(engine->numeric_output_location, 1);
            }
        }
    }
    run_large_q_probes(engine, texture, color_texture);
    glUniform1i(engine->numeric_output_location, 0);
    if (previous_dither) glEnable(GL_DITHER);
    glBindFramebuffer(GL_FRAMEBUFFER, (GLuint)previous_framebuffer);
    glViewport(viewport[0], viewport[1], viewport[2], viewport[3]);
    glDeleteFramebuffers(1, &framebuffer);
    glDeleteTextures(1, &texture);
    glDeleteTextures(1, &color_texture);
    LOGI("HOLO_GPU_NUMERIC status=%s samples=%d expected=34 reference_acceptance=NOT_RUN",
        valid && produced_samples == 34 ? "OUTPUT_READY" : "FAIL", produced_samples);
    LOGI("HOLO_GPU_COLOR_OUTPUT status=%s samples=%d expected=34 reference_acceptance=NOT_RUN",
        valid && produced_color_samples == 34 ? "OUTPUT_READY" : "FAIL", produced_color_samples);
}
static void draw_marker_region(struct engine *engine, const float position[2]) {
    double radius = 0.42 * (double)(engine->width < engine->height ? engine->width : engine->height) * engine->zoom;
    double center_x = 0.5 * engine->width + radius * position[0];
    double center_y = 0.5 * engine->height + radius * position[1];
    if (!isfinite(center_x) || !isfinite(center_y) ||
        center_x + 12.0 <= 0.0 || center_y + 12.0 <= 0.0 ||
        center_x - 12.0 >= engine->width || center_y - 12.0 >= engine->height) return;
    int left = (int)fmax(0.0, floor(center_x - 12.0));
    int bottom = (int)fmax(0.0, floor(center_y - 12.0));
    int right = (int)fmin((double)engine->width, ceil(center_x + 12.0));
    int top = (int)fmin((double)engine->height, ceil(center_y + 12.0));
    glScissor(left, bottom, right - left, top - bottom);
    glDrawArrays(GL_TRIANGLES, 0, 3);
}
static void draw_checked_scene(struct engine *engine, bool localized) {
    glDisable(GL_SCISSOR_TEST);
    glUniform1i(engine->numeric_output_location, localized ? 4 : 0);
    glDrawArrays(GL_TRIANGLES, 0, 3);
    if (!localized) return;
    glUniform1i(engine->numeric_output_location, 0);
    glEnable(GL_SCISSOR_TEST);
    for (int index = 0; index < engine->zero_count; ++index)
        draw_marker_region(engine, engine->zero_positions[index]);
    for (int index = 0; index < engine->pole_count; ++index)
        draw_marker_region(engine, engine->pole_positions[index]);
    for (int index = 0; index < HOLOMORPHIC_REMOTE_POLE_COUNT; ++index)
        draw_marker_region(engine, engine->remote_pole_positions[index]);
    double side = (double)(engine->width < engine->height ? engine->width : engine->height);
    double control_radius = fmin(38.0, fmax(26.0, 0.048 * side));
    int control_width = (int)fmin((double)engine->width, ceil(4.0 * control_radius + 32.0));
    int control_height = (int)fmin((double)engine->height, ceil(2.0 * control_radius + 18.0));
    glScissor(0, 0, control_width, control_height);
    glDrawArrays(GL_TRIANGLES, 0, 3);
    int motion_width = (int)fmin((double)engine->width, ceil(6.0 * control_radius + 46.0));
    int motion_bottom = engine->width < 10.0 * control_radius + 88.0 ?
        (int)floor(2.0 * control_radius + 14.0) : 0;
    glScissor(engine->width - motion_width, motion_bottom, motion_width, control_height + 1);
    glDrawArrays(GL_TRIANGLES, 0, 3);
    glDisable(GL_SCISSOR_TEST);
}
