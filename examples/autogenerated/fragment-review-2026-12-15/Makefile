# Run on a Linux host with x86-64 ICK, EGL, GLES 3 and Mesa llvmpipe.
HERE := $(dir $(abspath $(lastword $(MAKEFILE_LIST))))
OUT ?= $(HERE)replay
ICK ?= ick
INCLUDES ?=
GL_LIBS ?= -lEGL -lGLESv2
APP := $(HERE)gles
GEN := $(HERE)compiler/main
FLAGS := -std=c11 -O2 -fPIE -Wall -Wextra -Werror $(INCLUDES)
export EGL_PLATFORM=surfaceless
export LIBGL_ALWAYS_SOFTWARE=1
export LP_NUM_THREADS=4

.PHONY: check build live
build:
	mkdir -p "$(OUT)"
	"$(ICK)" $(FLAGS) -c "$(HERE)android/replay.c" -o "$(OUT)/timer.o"
	$(CC) "$(OUT)/timer.o" -o "$(OUT)/timer"
	"$(ICK)" $(FLAGS) -c "$(HERE)android/regions.c" -o "$(OUT)/regions.o"
	$(CC) "$(OUT)/regions.o" -lm -o "$(OUT)/regions"
	"$(ICK)" $(FLAGS) -I"$(APP)" -c "$(APP)/compare.c" -o "$(OUT)/compare.o"
	$(CC) "$(OUT)/compare.o" $(GL_LIBS) -lm -o "$(OUT)/compare"
	"$(ICK)" $(FLAGS) -I"$(APP)" -c "$(APP)/bool/driver.c" -o "$(OUT)/driver.o"
	$(CC) "$(OUT)/driver.o" $(GL_LIBS) -lm -o "$(OUT)/driver"

check: build
	"$(OUT)/timer" > "$(OUT)/replay.tsv"
	cmp "$(OUT)/replay.tsv" "$(HERE)android/replay.tsv"
	"$(OUT)/regions" > "$(OUT)/regions.tsv"
	cmp "$(OUT)/regions.tsv" "$(HERE)android/regions.tsv"
	"$(OUT)/compare" "$(GEN)/OtherGuard.frag" guard > "$(OUT)/OtherGuard-readback.txt"
	grep -Fx '4 6 6 6 1' "$(OUT)/OtherGuard-readback.txt"
	"$(OUT)/driver" "$(APP)/bool/uniform.frag" bool > "$(OUT)/bool.txt"
	grep -Fx '1 1 1 1 1' "$(OUT)/bool.txt"
	! "$(OUT)/driver" "$(APP)/bool/input.frag" bool > "$(OUT)/invalid-bool.txt" 2>&1
	grep -F 'input cannot have type bool' "$(OUT)/invalid-bool.txt"
	mkdir -p "$(OUT)/good" "$(OUT)/bad-wave" "$(OUT)/bad-quotient"
	cd "$(OUT)/good" && TEST_KIND=check ../compare "$(GEN)/HolomorphicLive.frag" > run.log
	cd "$(OUT)/bad-wave" && ! TEST_KIND=check ../compare "$(APP)/bad-wave.frag" > run.log
	cd "$(OUT)/bad-quotient" && ! TEST_KIND=check ../compare "$(APP)/bad-quotient.frag" > run.log
	grep -F 'observations=530 failures=0' "$(OUT)/good/run.log"
	grep -F 'observations=530 failures=207' "$(OUT)/bad-wave/run.log"
	grep -F 'observations=530 failures=204' "$(OUT)/bad-quotient/run.log"

live: build
	mkdir -p "$(OUT)/live"
	cd "$(OUT)/live" && TEST_LIVE=1 TEST_KIND=fixed ../compare "$(GEN)/HolomorphicLive.frag" "$(GEN)/Fixed6.frag" "$(GEN)/Fixed32.frag" > run.log
	sed -i '1s/unrolled/fixed/g' "$(OUT)/live/pairs.tsv" "$(OUT)/live/summary.tsv"
	cat "$(OUT)/live/summary.tsv"
