## Complex forms

### Custom validators

Writing a custom validator is straightforward, it is just a function.
See example code here for details.

Blog post with some info:

http://blog.thoughtram.io/angular/2016/03/14/custom-validators-in-angular-2.html

The validators in this step cannot yet be used as directives.

Because this example uses form builder, it uses the keys to refer to specific fields
in the form level validator. If you are willing to use the form control group manual
construction technique, you can use direct control references instead for slightly
better IDE assistance.
