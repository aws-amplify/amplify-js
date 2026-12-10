---
'@aws-amplify/api-graphql': patch
'@aws-amplify/pubsub': patch
---

fix(api-graphql,pubsub): clear ReconnectionMonitor timers when halted synchronously or closed
