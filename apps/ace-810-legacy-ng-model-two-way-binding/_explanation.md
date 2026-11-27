## Two-way binding with ngModel

You can still get minimal two-way binding in A2, with different syntax.
It does not need a form or any other support.

This is the first time we need to use a directive, though.

Box of bananas:
<http://www.bennadel.com/blog/3008-two-way-data-binding-is-just-a-box-of-bananas-in-angular-2-beta-1.htm>

Importantly, two-way binding is not in the Angular 2 "core". Rather, it is in
the "forms module", which you must add to the project. The purpose of this
design is that applications which do not need NgModel, a rather complex piece of
code, do not pay the price including it.
