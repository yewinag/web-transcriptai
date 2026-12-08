# TranscriptAI — Analytics Specification

**Product:** TranscriptAI  
**Status:** Planning  
**Initial analytics platform:** Google Analytics 4 (GA4)

## 1. Objectives

Understand how visitors discover and use TranscriptAI.

The primary measurement goal is to understand the journey from landing-page visit to successful transcript viewing.

## 2. Analytics Platforms

| Platform | Purpose |
|---|---|
| Google Analytics 4 | Product usage and visitor behavior |
| Google Search Console | Organic search performance |
| Google Tag Manager | Optional future tag management |

Initial implementation can use GA4 directly. Google Tag Manager is not mandatory for MVP.

## 3. User Journey

1. Visitor opens the homepage.
2. Visitor interacts with the YouTube URL input.
3. Visitor starts video processing.
4. Transcript extraction succeeds or fails.
5. Visitor opens and reads the transcript.
6. Visitor uses translation or AI features.
7. Visitor returns to TranscriptAI.

## 4. Proposed Events

| Event | Trigger |
|---|---|
| `landing_page_view` | Homepage is viewed |
| `video_url_entered` | Valid video URL is entered |
| `analyze_clicked` | Visitor clicks Analyze |
| `video_processing_started` | Processing actually begins |
| `video_processing_completed` | Processing succeeds |
| `video_processing_failed` | Processing fails |
| `transcript_viewed` | Transcript is displayed |
| `transcript_copied` | Transcript is copied |
| `timestamp_clicked` | A transcript timestamp is selected |
| `translation_selected` | User selects a translation |
| `summary_generated` | Summary generation succeeds |
| `key_insights_generated` | Key insights generation succeeds |
| `notes_generated` | Structured notes generation succeeds |

These are proposed custom events. Avoid duplicating GA4's automatically collected events without a clear reason.

## 5. Proposed Event Parameters

| Parameter | Example | Purpose |
|---|---|---|
| `video_language` | `my` | Transcript language |
| `transcript_source` | `asr` | Caption source |
| `processing_duration_seconds` | `18` | Processing performance |
| `feature_type` | `summary` | Feature usage |
| `processing_status` | `success` | Outcome |

Only collect parameters that are necessary for product analysis.

Do not send raw YouTube URLs, video IDs, transcript text, user notes, personal information, credentials, or private API responses.

## 6. Key Metrics

### Acquisition

- Total visitors.
- New visitors.
- Organic visitors.
- Traffic sources.
- Landing-page performance.

### Activation

- Analyze click rate.
- Processing success rate.
- Successful transcript viewing rate.

### Engagement

- Transcript copy rate.
- Translation usage rate.
- Summary generation rate.
- Key insights usage rate.
- Structured notes usage rate.

### Retention

- Returning visitors.
- Repeat processing sessions.
- Returning feature usage.

## 7. Primary Product Metric

**Activation Rate**

Definition:

Unique visitors who successfully view a transcript divided by unique visitors.

This is an initial product metric. Its exact denominator and attribution window should be finalized during implementation.

## 8. Staging and Production

Use separate GA4 properties for staging and production.

### Staging

- Use a staging-specific measurement ID.
- Generate test traffic.
- Verify event names and parameters.
- Confirm that failed and successful processing events are distinguished.
- Avoid mixing test data with production data.

### Production

- Use a production-specific measurement ID.
- Verify real-time events after launch.
- Configure key events and conversion reporting.
- Monitor event consistency.

## 9. Privacy Requirements

- Do not collect transcript content.
- Do not collect private user notes.
- Do not send raw video URLs or video IDs by default.
- Do not send passwords, tokens, or API keys.
- Minimize personal data.
- Implement a consent approach appropriate to applicable privacy laws and jurisdictions.
- Review GA4 data retention and consent settings.

## 10. Future Tasks

- Create GA4 properties.
- Define final event schemas.
- Implement a centralized frontend analytics helper.
- Connect Search Console.
- Test events in staging.
- Define conversion events.
- Create a product analytics dashboard.