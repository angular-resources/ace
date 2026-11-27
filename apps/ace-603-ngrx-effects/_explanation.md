## NgRx Effects

This step builds upon the ngrx/store introductory step to show a simple effect. In this example, we add two effects:

1. ackAll\$ simply asks the user for confirmation (using window.confirm
   and the RxJS filter operator).
2. init\$ uses @ngrx's initialization mechanism to load the initial
   values before displaying the app.
