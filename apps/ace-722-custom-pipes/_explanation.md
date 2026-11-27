## Custom pipes

By default, custom pipes are "pure" -- they only re-run when they detect
a change to a primitive or to an object reference (not to the properties
within the object or array).

Impure pipes are run during every change detection cycle, and therefore
get called far more often. To mark a pipe as impure, set "pure" to false
in the pipe definition.

Discussion:

https://angular.dev/guide/pipes/change-detection#detecting-pure-changes-to-primitives-and-object-references
