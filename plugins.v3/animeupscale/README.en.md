# Anime Video Upscaling

This plugin integrates the task queue, GPU inference, and FFmpeg pipeline of [anime-upscale](https://github.com/RWDai/anime-upscale) directly into MoviePilot. It does not connect to a separate service; after installation, upscaling tasks run inside the MoviePilot backend process.

## Requirements

- Linux x86_64
- An NVIDIA GPU with a working driver
- GPU access for the MoviePilot container through the NVIDIA Container Runtime
- `ffmpeg` and `ffprobe` inside the container, with FFmpeg including `hevc_nvenc`
- Access to PyPI and the PyTorch CUDA 12.6 wheel index while the plugin installs
- At least 2 GiB of shared memory for the MoviePilot container is recommended
- Only the standard `moviepilot-v3` image is supported for now; the free-threaded OpenCV and Safetensors wheels required by `moviepilot-v3t` have not been published yet

Docker Compose needs to grant the MoviePilot service GPU access, for example:

```yaml
services:
  moviepilot:
    gpus: all
    shm_size: 2gb
    environment:
      NVIDIA_DRIVER_CAPABILITIES: compute,utility,video
```

The plugin dependencies install inference packages such as `torch==2.13.0+cu126`, OpenCV, and Spandrel. They go into MoviePilot's shared Python environment and are large; after upgrading or rebuilding the MoviePilot image you may need to reinstall the plugin dependencies.

## Paths

- `Input root`: the video root directory readable by the MoviePilot process.
- `Output root`: the directory upscaling results are written to; it must already exist and be writable by MoviePilot.
- Input and output paths entered when creating a task are relative to the corresponding root; the plugin rejects absolute paths and directory escapes.
- Input files are never overwritten; existing outputs or already-registered targets are not queued again.

## Models

The default model directory is `AnimeUpscale/models` under MoviePilot's plugin data directory; a persistent directory can also be specified. Models can be placed manually, or downloaded manually after entering a trusted download URL. With automatic download enabled, missing models that have a URL configured are downloaded in order when the plugin is enabled; existing files that fail verification are not overwritten automatically.

```text
2x-StarSample-V2-Lite.safetensors
4008dfc72295bb48574a389bf4bd4e55d9af3766f34b6b68cc7bc0c78bd22a0b

AnimeSR_v2.pth
d0f29c8966b53718828bd424bbdc306e7ff0cbf6350beadaf8b5b2500b108548
```

Model downloads are first written to a `.part` file, up to 10 GiB, and atomically replace the final file only after the SHA256 matches. The first check of an existing model computes the full digest; later checks use the cache while file size and modification time are unchanged.

## Tasks and lifecycle

- One plugin instance runs a single task at a time; tasks and logs are stored in the plugin data directory.
- When MoviePilot restarts, tasks that were running are marked failed and can be retried manually; queued tasks continue to be processed.
- Switching models releases the old model's GPU memory and loads the new model.
- Disabling or reconfiguring the plugin requests cancellation of the current task and waits for FFmpeg and the inference pipeline to exit.
- Output is always a 2x-resolution MKV using HEVC Main10/NVENC on the configured GPU, copying source audio tracks, subtitles, attachments, chapters, and metadata where possible; MP4 `mov_text` subtitles are converted to Matroska-compatible SubRip subtitles.
- The current version only supports videos with a detectable constant frame rate, never overwrites existing output, and does not offer per-frame resume.

The AnimeSR v2 network architecture comes from TencentARC/AnimeSR and the main body is distributed under Apache-2.0; see `LICENSES/AnimeSR-GPL-3.0.txt` (upstream file name kept) for the upstream license and third-party component license compilation.
