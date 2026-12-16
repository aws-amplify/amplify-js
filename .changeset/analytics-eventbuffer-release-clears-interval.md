---
'@aws-amplify/analytics': patch
---

fix(analytics): stop released Kinesis, Kinesis Firehose and Personalize event buffers from keeping their flush interval, flush and release the buffer that a credentials change replaces instead of leaving it running, and record Personalize media auto-tracking events through the current session instead of the one that started the tracking
