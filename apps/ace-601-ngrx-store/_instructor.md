#### Notes on state

Kyle wrote the following a while back, it is pasted here so that we
don't lose track of it as we improve the curriculum comments about
state.

I rather wish that the fundamental design of Angular 2 had made
stateless components the default, with state something that could be
opted into for the special cases. The progression for real
applications in our work has been something like the following:

- A rat's nest of mutability everywhere, with various hacky ways of
  pushing copies of state all over to where you need them. Obviously
  this is a situation to be noticed and fixed, not a plan. This is where
  you end up if you just start learning the most basic Angular 2
  capabilities and applying them.

- Centralize state in to "services", and let change detection cause the
  data to flow. This works for a while until you realize that you need
  better control over how states change.

- Invent some little thing that manages state using observables with
  intentional changes. This works for a while also, until you realize
  that you are reinventing things other people already invented.

- Swap that out for a much better thought through and implemented
  version of the same idea, such as @ngrx/store, NGXS, Akita, or mobx.

- Alternatively, find that some other state management mechanism like
  FireBase provides many of the same advantages. And possibly some other
  advantages also, like automatically persisting your state.

- Keep one's eyes open for the future in which I expect things more like
  Relay, Falcor, etc will end up as the dominant way to manage state.

Now you might think from this description but I'm talking only about
huge complex enterprise apps. Not true. Even fairly small
applications can end up having surprising difficulty in state
management. I have a piece of training curriculum which attempts to
manage state responsibly in a tiny application whose code can be fully
reviewed in just a few minutes. It ends up at the third bullet point
in the list above.

You might also think, "but I'm not talking about application state,
I'm just talking about whether a checkbox is checked on a form". This
sort of thing initially seems like it can be omitted from a broad
notion of application state, and that is true, until you want to
implement certain features, and then it is not true anymore.
