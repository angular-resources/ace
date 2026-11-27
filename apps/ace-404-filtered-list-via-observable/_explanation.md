## Filtered list via Observables

While the previous step show just a single layer of user interaction
causing server-side data loading, this step now shows two layers, more
typical of real enterprise application.

Both the left and right portions of the screen are populated with data
from a server-side API; unlike much of what we have seen to this
point, the data is not mocked nor preloaded in the user interface
code.

Important features of this realistic example:

- As you change the employee name filter, changes are de-bounced to
  avoid excessive server requests.
- Requests to load data from the server are automatically kept in
  order by the observable stream mechanism.
- You can experiment with variable API latency (jitter) in
  `employee-loader.ts` to see this happen.
- As you click on an employee, their details are fetched; these
  requests are also kept in order similarly.
