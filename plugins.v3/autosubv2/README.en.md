# AI Subtitle Generation (v2)

Automatically generates video subtitles and uses a large model to translate them into Chinese.

Modified from [autosub](https://github.com/lightolly/MoviePilot-Plugins) and adapted to MoviePilot V3; thanks to the original author.

## Features

- Extract subtitles from the video audio track (using faster-whisper)
- Extract subtitles from embedded video subtitles
- Extract subtitles from external subtitle files
- Translate subtitles into Chinese with a large model (OpenAI)
- Batch translation for efficiency
- Sliding-window context configuration for more coherent translation
- Multiple subtitle extraction language preferences
- Listen for media library-ingest events and generate subtitles automatically
- Manually trigger subtitle generation tasks
- Task queue mechanism for concurrency safety
- Task status list display (waiting / running / completed / failed)

## Configuration

### Basic settings

| Option | Description | Default |
| --- | --- | --- |
| Enable plugin | Whether the plugin is enabled | No |
| Clear history | Clear finished task records (completed, skipped, or failed) | No |
| Run automatically on media ingest | Generate subtitles automatically after a media ingest event | Yes |
| Run once manually | Run a task immediately after saving the configuration | No |
| Send notifications | Whether to send task execution notifications | No |
| File size (MB) | Minimum video file size to process; smaller files are skipped | 10 |
| Subtitle source language preference | Priority strategy for subtitle extraction | Prefer original-audio subtitles |
| Translate into Chinese | Whether to translate subtitles into Chinese with a large model | Yes |

### ASR settings (speech recognition)

| Option | Description | Default |
| --- | --- | --- |
| Allow extraction from audio track | Whether subtitles may be extracted from the video audio track | Yes |
| faster-whisper model | Whisper model size to use | base |
| Use proxy to download model | Whether to download the model through a proxy | Yes |

### Translation API settings

> Optionally use the ChatGPT plugin configuration or custom OpenAI API parameters.

| Option | Description | Default |
| --- | --- | --- |
| Reuse ChatGPT plugin configuration | Use the ChatGPT plugin parameters already configured in the system | No |
| Use proxy server | Access the OpenAI API through the proxy configured in MoviePilot | No |
| Compatibility mode | Enable compatibility mode (bypass `/v1` path joining) | No |
| OpenAI API URL | Custom OpenAI API address | https://api.openai.com |
| API key | OpenAI API Key | None |
| Custom model | LLM model name to use (for example gpt-3.5-turbo) | gpt-3.5-turbo |

### Translation parameters

| Option | Description | Default |
| --- | --- | --- |
| Enable batch translation | Batch translation for efficiency | Yes |
| Lines per batch | Subtitle lines processed per batch | 10 |
| Context window size | Context lines considered during translation | 5 |
| LLM request retries | Retries when translation fails | 3 |
| Merge whole sentences when translating English | Merge words of English subtitles before translating, for better quality | No |

### Manual run settings

| Option | Description | Default |
| --- | --- | --- |
| Media path | Absolute paths of media files or folders to process, one per line | Empty |

## Subtitle extraction strategy

Extraction priority: external subtitles > embedded subtitles > audio-track recognition.

The strategy choice mainly depends on the video source language and the large model's translation ability. For non-English videos with multilingual subtitles, choose by these principles:

1. English subtitles only
    - Use only English subtitles as the translation source
    - When the video has no English subtitles, use ASR extraction
    - Suitable when the large model only supports Chinese-English translation

2. Prefer English subtitles
    - Prefer English subtitles as the translation source
    - Without English subtitles, use subtitles in other languages
    - When no subtitles exist at all, use ASR extraction
    - Suitable when the large model performs better at English-to-Chinese translation

3. Prefer original-audio subtitles
    - Prefer subtitles in the video's original language
    - Without original-audio subtitles, use English subtitles
    - When no subtitles exist at all, use ASR extraction
    - Suitable when the large model supports multilingual translation with good quality

## Translation methods

The plugin supports two ways to call a large model for translation:

1. **Reuse the ChatGPT plugin configuration**
   - With "Reuse ChatGPT plugin configuration" enabled, the ChatGPT plugin parameters maintained in the system are used automatically
   - Including API Key, API URL, proxy use, and so on
   - Suitable for users who already have the ChatGPT plugin for quick deployment

2. **Custom OpenAI API parameters**
   - With "Reuse ChatGPT plugin configuration" disabled, configure independently:
     - API address (reverse proxy supported)
     - API Key
     - Model to use
     - Whether to use a proxy
     - Whether to enable compatibility mode (avoiding `/v1` path conflicts)

---

## Notes

1. Translation depends on the large model configuration; make sure the OpenAI Key or ChatGPT plugin is configured correctly before use.
2. The first use of audio-track recognition downloads the model automatically from HuggingFace. Enabling "Use proxy to download model" uses the proxy configured in MoviePilot.
3. Media paths support absolute paths of single files or folders. A folder is processed recursively for all video files inside, and external subtitles are looked up in the same directory as the media file.
4. Batch translation reduces API calls by processing multiple subtitle lines at once. If the translation result line count does not match the source, it automatically falls back to line-by-line translation.
5. Context window size and batch line count need adjusting to the large model's inference ability. When the model is not capable enough, an oversized batch or context window may hurt translation quality.
6. Translated Chinese subtitles are tagged as machine-translated.
7. While running, the plugin starts a background thread consuming the task queue; closing the plugin clears the queue and terminates the current task.
8. MoviePilot V3's Python 3.14 dependencies support Linux x64/ARM64, Windows x64, and macOS 14+ Apple Silicon; macOS Intel is not supported yet.

## todo

- Workflow/API endpoints
- Refresh the media library after a task completes
