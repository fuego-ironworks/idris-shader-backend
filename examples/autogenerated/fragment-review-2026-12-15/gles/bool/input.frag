#version 300 es
precision highp float;
precision highp int;
flat in bool u_active;
layout(location = 0) out vec4 rgb;
void main() {
  float brightness = u_active ? 1.0 : 0.0;
  rgb = vec4(brightness, brightness, brightness, 1.0);
}
