# Komponentët

Importohen nga `@/components/blocks`, `@/components/ui` dhe `@/components/layout`.

## blocks

Çdo faqe e 2.0 ndërtohet nga këto:

| Komponenti | Përdorimi |
| --- | --- |
| `PageTitle` | Ku jam dhe, me një fjali, çfarë bëj këtu |
| `Verdict` | Përgjigjja e faqes: një numër i madh dhe një fjali |
| `Group`, `Row` | Rreshta që shkojnë bashkë; rreshti hap një faqe ose mban një kontroll |
| `Amount` | − numër +; numri edhe shkruhet |
| `NextStep` | Çfarë kërkon vëmendje tani |

## ui

| Komponenti | Përdorimi |
| --- | --- |
| `Txt` | I vetmi komponent për tekst; tregon vetë gjermanishten në kllapa |
| `Button`, `TextButton`, `IconButton`, `Fab` | Veprime |
| `Field`, `NumberField`, `Stepper`, `Slider`, `DateField`, `Select`, `Toggle` | Futja e të dhënave |
| `Segmented`, `Tiles` | Një zgjedhje nga disa |
| `Info` | Shpjegimi pranë një fushe, **gjithmonë i hapur** |
| `Surface`, `Hero`, `Section`, `Columns`, `Collapsible` | Vendosja në faqe |
| `TotalRow`, `Pill`, `StackedBar`, `StepProgress` | Rezultate dhe gjendje |
| `Avatar`, `Icon` | Të tjera |

## layout

| Komponenti | Përdorimi |
| --- | --- |
| `Screen` | Çdo ekran: sfondi, hapësirat e sigurta, `header`, `footer` |
| `Sheet` | Përmbajtja e një flete nga poshtë |
| `PartPage` | Faqja e një pjese: kthimi, titulli, butoni „Gati“ |
| `HomeHeader` | Koka e Kreut: data, përshëndetja, gjuha, rrethi i profilit |
| `TopBar`, `FooterActions`, `OnboardingHeader` | Koka dhe butonat kryesorë |
| `AppTabs`, `FloatingNewOrder` | Navigimi poshtë dhe „Punë e re“ |

## Shembull

```tsx
const { t } = useI18n();

<Field
  label={t('f.street')}                 // Rruga dhe numri (Straße & Hausnummer)
  value={customer.street}
  onChange={(street) => setCustomer({ street })}
  info={<Info term="leit" />}           // shpjegim i hapur
/>
```
