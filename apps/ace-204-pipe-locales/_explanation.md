## Pipe Locales

Internationalization (i18n) is a large topic with many parts, but one
part that can be implemented relatively simply is adding locales to
the built-in pipes.

DecimalPipe, CurrencyPipe, PercentPipe, and DatePipe are all localized.
This means that they will appear in the format appropriate for en-US
(American English), but that this is overridable.

In a component, we can use Providers to change the default locale from
en-US to another locale that the pipes will use instead. We can also
change the default currency from USD to another currency that the
CurrencyPipe will use instead.

Additionally, the locale can be changed in the template separately
from the app/feature default.

In order for either type of locale definition to work (Provider-level
or point-of-use), the locales must be registered with
`registerLocaleData()` - see `main.ts` for this in action.

Note: Providers are a part of Angular's Dependency Injection system.
We will learn more about Dependency Injection later.
