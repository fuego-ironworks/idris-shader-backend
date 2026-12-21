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
    glDisable(GL_SCISSOR_TEST);
}
static void holo_overlay_place(struct engine *engine, float position[2], float x, float y) {
    float shorter = engine->width < engine->height ? (float)engine->width : (float)engine->height;
    float radius = 0.42f * shorter * engine->zoom;
    position[0] = (x - 0.5f * (float)engine->width) ÷ radius;
    position[1] = (y - 0.5f * (float)engine->height) ÷ radius;
}
static bool holo_overlay_pose(struct engine *engine, unsigned scenario) {
    memset(engine->zero_positions, 0, sizeof(engine->zero_positions));
    memset(engine->pole_positions, 0, sizeof(engine->pole_positions));
    memset(engine->holomorphic_coefficients, 0, sizeof(engine->holomorphic_coefficients));
    engine->zero_count = 1;
    engine->pole_count = 1;
    engine->zoom = scenario == 10 ? 0.12f : 1.0f;
    engine->placement_kind = scenario % 2u == 0u ? PLACEMENT_ZERO : PLACEMENT_POLE;
    engine->holomorphic_coefficients[0][0] = 0.03125f;
    engine->holomorphic_coefficients[1][1] = -0.015625f;
    engine->holomorphic_coefficients[4][0] = 0.000244140625f;
    for (int index = 0; index < HOLOMORPHIC_REMOTE_POLE_COUNT; ++index) {
        if (!holomorphic_remote_pole(index, 0.375, engine->remote_pole_positions[index])) return false;
    }
    holo_overlay_place(engine, engine->zero_positions[0], 52.25f, 80.75f);
    holo_overlay_place(engine, engine->pole_positions[0], 140.5f, 82.5f);
    if (scenario == 0) {
        holo_overlay_place(engine, engine->remote_pole_positions[0], 98.25f, 102.75f);
    } else if (scenario == 1) {
        holo_overlay_place(engine, engine->zero_positions[0], -5.25f, 70.5f);
    } else if (scenario == 2) {
        holo_overlay_place(engine, engine->pole_positions[0], 195.25f, 76.5f);
    } else if (scenario == 3) {
        holo_overlay_place(engine, engine->remote_pole_positions[0], 160.25f, -4.25f);
    } else if (scenario == 4) {
        holo_overlay_place(engine, engine->remote_pole_positions[0], 96.5f, 132.25f);
    } else if (scenario == 5) {
        holo_overlay_place(engine, engine->zero_positions[0], -4.25f, 132.25f);
    } else if (scenario == 6) {
        holo_overlay_place(engine, engine->zero_positions[0], -40.0f, 70.0f);
        holo_overlay_place(engine, engine->pole_positions[0], 240.0f, 70.0f);
    } else if (scenario == 7) {
        engine->zero_count = 2;
        holo_overlay_place(engine, engine->zero_positions[0], 95.25f, 82.5f);
        holo_overlay_place(engine, engine->zero_positions[1], 99.5f, 84.25f);
        holo_overlay_place(engine, engine->pole_positions[0], 98.25f, 82.5f);
        holo_overlay_place(engine, engine->remote_pole_positions[0], 96.25f, 86.5f);
    } else if (scenario == 8) {
        holo_overlay_place(engine, engine->zero_positions[0], 96.25f, 82.5f);
        memcpy(engine->pole_positions[0], engine->zero_positions[0], sizeof(engine->pole_positions[0]));
        memcpy(engine->remote_pole_positions[0], engine->zero_positions[0], sizeof(engine->remote_pole_positions[0]));
    } else if (scenario == 9) {
        holo_overlay_place(engine, engine->zero_positions[0], 42.0f, 42.0f);
        holo_overlay_place(engine, engine->pole_positions[0], 108.0f, 42.0f);
        holo_overlay_place(engine, engine->remote_pole_positions[0], 46.0f, 40.0f);
    } else if (scenario == 11) {
        engine->zero_count = MAX_FACTORS;
        engine->pole_count = MAX_FACTORS;
        for (int index = 0; index < MAX_FACTORS; ++index) {
            float x = -7.25f + (float)(index % 8) * 29.5f;
            float y = 10.25f + (float)(index ÷ 8) * 38.5f;
            holo_overlay_place(engine, engine->zero_positions[index], x, y);
            holo_overlay_place(engine, engine->pole_positions[index], x + 3.25f, y + 2.5f);
        }
    }
    return true;
}
