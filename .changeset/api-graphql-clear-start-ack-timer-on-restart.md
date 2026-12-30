---
'@aws-amplify/api-graphql': patch
---

fix(api-graphql): clear the start ack timer of the previous start when a reconnect restarts a subscription, so the old timer cannot fail the restarted subscription after AppSync acknowledged it and trigger a resend of the same id, which AppSync rejects with DuplicatedOperationError
