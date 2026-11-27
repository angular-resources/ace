## NgRx Store - Elm/Redux Architecture

### An industry-wide idea

State in a central place

immutable data

control of change

### History

Elm

Redux

### Angular implementation

Angular is neutral as to what overall application architecture you
adopt, other than encouraging a component-based approach, and urging
one-way dataflow.

http://victorsavkin.com/post/137821436516/managing-state-in-angular-2-applications

It is possible to use the "Redux" architecture, for example. You can
read more about it below.

https://medium.com/google-developer-experts/angular-2-introduction-to-redux-1cf18af27e6e#.e4h744w8t

The key piece of tooling to make this easy is NgRx; it is not part of
the Angular project nor is it a Google product, but it is developed
partly by people on the Angular team.

ngrx/store - RxJS powered state management for Angular applications, inspired by Redux:
https://github.com/ngrx/store

Comprehensive Introduction to @ngrx/store:
https://gist.github.com/btroncone/a6e4347326749f938510

Rob Wormald

http://onehungrymind.com/build-better-angular-2-application-redux-ngrx/

"My buddy Rob Wormald created an awesome Redux implementation using
RxJS called @ngrx/store. This gives us all the power of Redux combined
with the power of observables which makes for a very, very powerful
stack."

Mike Ryan's advice on using ngrx/store:

https://twitter.com/MikeRyanDev/status/972160260000616448

> If some piece of state meets these conditions put it in the Store:
>
> 1. The state will be shared with other components or services
> 2. Actions from other components or effects should cause the state to change
> 3. The state must be retrieved via a side effect (like a service call)
>
> Otherwise leave it in your component or service. Don't put everything in
> your global state container!
