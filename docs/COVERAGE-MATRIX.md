# Coverage matrix

| Feature / risk               |          UI |      API | Priority | Status                               |
| ---------------------------- | ----------: | -------: | -------- | ------------------------------------ |
| Homepage availability        |         Yes |        — | P0       | Automated smoke                      |
| Sign-in navigation           |         Yes |        — | P1       | Automated smoke                      |
| Product catalogue visibility |         Yes |      Yes | P0       | Automated; DOM hook to confirm       |
| Categories endpoint          |           — |      Yes | P1       | Automated                            |
| Product search               | Input smoke |      Yes | P1       | Route/query to confirm               |
| Invalid login                |         Yes |        — | P1       | Automated; message oracle to confirm |
| Valid login                  |    Optional | Optional | P1       | Requires secrets                     |
| Cart add/remove/quantity     |     Planned |  Planned | P1       | Deferred                             |
| Checkout/payment/invoice     |     Planned |  Planned | P1       | Deferred; requires isolated data     |
| Profile/favorites            |     Planned |  Planned | P2       | Not implemented                      |
| Contact form                 |     Planned |  Planned | P2       | Not implemented                      |
| Admin                        |     Planned |  Planned | P3       | Not implemented                      |

A portfolio framework should show deliberate scope, not pretend every feature is covered. Expand this matrix as verified scenarios are implemented.
