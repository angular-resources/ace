## Observables

We continue to refine the application, this time by hiding the details
of the Response object inside the service. That means using a .map() to
handle the parsing of the JSON inside the Response object, so the
subscribe in the component just gets data as its payload.

There's still that annoying .subscribe() in the component, though. We'll
deal with it next.

### The least you need to know about Observables

Although rarely recommended, it is possible to build a high quality,
large Angular application with minimal use of Observables. Thus the
least you truly need to know is that an Observable can, in simple
cases, work like a Promise, and be easily converted to a Promise.

### Observables as the pipeline of data flow in Angular.
