# Flowchart: Inventarissysteem Boodschappen Weergave

## Mermaid Diagram Code
```mermaid
flowchart TB
    Start([Gebruiker opent applicatie]) --> Router[Vue Router]
    
    Router --> |/groceries/| Overview[Overview.vue Component]
    Router --> |/groceries/create| Create[Create.vue Component]
    Router --> |/groceries/order| Order[Order.vue Component]
    
    %% Overview Flow
    Overview --> GetInv1[Vraagt getInv getter aan]
    GetInv1 --> Store1[Store: getInv computed]
    Store1 --> State1[State: invStore.value]
    State1 --> Return1[Retourneert volledige inventaris array]
    Return1 --> Display1[Toont alle producten in tabel]
    Display1 --> Edit[Gebruiker klikt op Edit knop]
    Edit --> EditMode[EditMode wordt geactiveerd voor item]
    EditMode --> InputFields[Input velden worden zichtbaar]
    InputFields --> |Cancel| Restore[Herstelt originele waarden]
    InputFields --> |Save| Update1[Wijzigt directe waarden in state]
    Restore --> Display1
    Update1 --> Display1
    
    %% Order Flow
    Order --> GetInv2[Vraagt getInv getter aan]
    GetInv2 --> Store2[Store: getInv computed]
    Store2 --> State2[State: invStore.value]
    State2 --> Return2[Retourneert volledige inventaris array]
    Return2 --> Filter[Computed: stockFilter]
    Filter --> FilterLogic{actualAmount < minimumAmount?}
    FilterLogic --> |Ja| Include[Voeg toe aan gefilterde lijst]
    FilterLogic --> |Nee| Exclude[Sluit uit van lijst]
    Include --> DisplayFiltered[Toont alleen producten met lage voorraad]
    Exclude --> DisplayFiltered
    DisplayFiltered --> |Geen items| EmptyMsg[Toont 'Alles heeft voldoende voorraad']
    DisplayFiltered --> |Items aanwezig| LowStock[Toont items in rood met Order knop]
    
    %% Create Flow
    Create --> InitForm[GroceryForm component initialiseren]
    InitForm --> EmptyGrocery[Leeg grocery object aanmaken]
    EmptyGrocery --> FormDisplay[Toon formulier met lege velden]
    FormDisplay --> UserInput[Gebruiker vult formulier in]
    UserInput --> |Cancel| Navigate1[Router.push naar /groceries/]
    UserInput --> |Submit| EmitSubmit[Emit 'submit' event met nieuwe data]
    EmitSubmit --> SubmitHandler[Create.vue submitGrocery handler]
    SubmitHandler --> AddAction[Store Action: addGrocery]
    AddAction --> PushState[Push nieuwe grocery naar invStore.value]
    PushState --> Navigate2[Router.push naar /groceries/]
    Navigate1 --> Overview
    Navigate2 --> Overview
    
    %% Reactive Updates
    PushState -.Reactive Update.-> State1
    PushState -.Reactive Update.-> State2
    Update1 -.Reactive Update.-> State2
    
    style Store1 fill:#4a90e2,color:#fff
    style Store2 fill:#4a90e2,color:#fff
    style State1 fill:#f39c12,color:#fff
    style State2 fill:#f39c12,color:#fff
    style AddAction fill:#27ae60,color:#fff
    style Filter fill:#9b59b6,color:#fff
```

## Gedetailleerde Beschrijving van de Flow

### 1. **Hoofdcomponenten**

#### **Store (store.js)**
- **State**: `invStore` - ref array met alle boodschappen
- **Getters**: 
  - `getInv` - computed die volledige inventaris retourneert
  - `getGroceryById(id)` - computed die specifiek item zoekt
- **Actions**:
  - `addGrocery(grocery)` - voegt nieuwe boodschap toe aan state

### 2. **Data Flow per Pagina**

#### **Overview.vue - Alle boodschappen weergeven**
1. Component importeert `getInv` getter uit store
2. Getter haalt data op uit `invStore.value`
3. Data wordt reactive gebonden aan template
4. Alle items worden getoond in tabel
5. Edit functionaliteit:
   - Originele waarden worden opgeslagen in local state
   - Bij cancel: waarden worden hersteld
   - Bij save: directe mutatie van state object properties

#### **Order.vue - Lage voorraad weergeven**
1. Component importeert `getInv` getter uit store
2. Getter haalt data op uit `invStore.value`
3. Computed property `stockFilter` filtert items:
   - Controleert: `actualAmount < minimumAmount`
   - Retourneert alleen items die aan voorwaarde voldoen
4. Gefilterde items worden getoond in rood
5. Order knop is zichtbaar (maar disabled)

#### **Create.vue - Nieuwe boodschap toevoegen**
1. Component gebruikt `GroceryForm` component
2. Leeg grocery object wordt doorgegeven als prop
3. Gebruiker vult formulier in
4. Bij submit:
   - Form emit 'submit' event met nieuwe data
   - Create.vue vangt event op met `submitGrocery`
   - Roept `addGrocery` action aan uit store
   - Action pusht nieuwe item naar `invStore.value`
   - Router navigeert terug naar overview
5. Vue's reactivity systeem update automatisch alle componenten

### 3. **Reactivity Flow**
- State is een `ref()` in de store
- Getters zijn `computed()` die automatisch herberekenen bij state changes
- Componenten die getters gebruiken updaten automatisch
- Directe mutaties (zoals in Overview edit) triggeren ook updates

### 4. **Key Interactions**

```
User Action → Component Event → Store Action → State Update → Getter Recompute → UI Update
```

### 5. **Belangrijke Opmerkingen**
- **Geen async operations**: Alle data is lokaal, geen API calls
- **Direct state mutations**: In Overview.vue worden state properties direct gemuteerd
- **Computed filtering**: Order.vue gebruikt computed voor real-time filtering
- **Component communication**: Via props down, events up pattern (GroceryForm)

---

## Gebruiksinstructies

### Voor Draw.io:
1. Open Draw.io (https://app.diagrams.net/)
2. Kies "Create New Diagram"
3. Kies "Blank Diagram"
4. Ga naar: Arrange → Insert → Advanced → Mermaid
5. Plak de Mermaid code hierboven
6. Klik "Insert"

### Voor Lucidchart:
1. Open Lucidchart
2. Import as Mermaid diagram
3. Of handmatig overtekenen met de beschrijving als referentie

### Alternatief - Online Mermaid Renderer:
- https://mermaid.live/ - plak de code direct en zie het resultaat

---

## Legenda Kleuren
- **Blauw**: Store Getters
- **Oranje**: State
- **Groen**: Store Actions
- **Paars**: Computed Properties/Filters
- **Standaard**: UI Components en Logic

