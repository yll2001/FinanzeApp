# Komponentët

Importohen nga `@/components/ui` dhe `@/components/layout`.

## ui

| Komponenti | Përdorimi |
| --- | --- |
| `Txt` | I vetmi komponent për tekst; tregon vetë gjermanishten në kllapa |
| `Button`, `TextButton`, `IconButton`, `Fab` | Veprime |
| `Field`, `NumberField`, `Stepper`, `Slider`, `DateField`, `Select`, `Toggle` | Futja e të dhënave |
| `Segmented`, `Chips`, `Tiles` | Një zgjedhje nga disa |
| `Info` | Shpjegimi pranë një fushe, **gjithmonë i hapur** |
| `Surface`, `Hero`, `Section`, `Columns`, `Collapsible` | Vendosja në faqe |
| `Stat`, `TotalRow`, `Pill`, `StackedBar`, `StepProgress`, `Dots` | Rezultate dhe gjendje |
| `EmptyState`, `Avatar`, `Icon` | Të tjera |

## layout

| Komponenti | Përdorimi |
| --- | --- |
| `Screen` | Çdo ekran: sfondi, hapësirat e sigurta, `header`, `footer` |
| `Sheet` | Përmbajtja e një flete nga poshtë |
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
