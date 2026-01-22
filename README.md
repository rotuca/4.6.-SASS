# Proyecto 4 SASS - Sistema Avanzado de Utilidades CSS

Este proyecto demuestra el poder de **SASS (Syntactically Awesome Style Sheets)** para generar automáticamente sistemas completos de clases de utilidad CSS, incluyendo paletas de colores, tipografía, espaciado y familias de fuentes mediante **bucles @for**, **iteradores @each** y el **módulo sass:list**.

## Manual de Creación Paso a Paso

### Paso 1: Crear el proyecto Angular
```powershell
ng new proyectoSASS
```

**Opciones durante la creación:**
- ¿Routing? → **No**
- ¿Stylesheet? → **SCSS**

**📚 Explicación técnica:**
- SCSS es **esencial** para este proyecto
- Usaremos features avanzadas de SASS: @for, @each, @use, list functions
- No se necesitan librerías CSS externas (Bootstrap, Tailwind)
- **Objetivo**: Crear nuestro propio sistema de utilidades

---

### Paso 2: Crear el sistema de colores (styles.scss)

Edita `src/styles.scss`:

```scss
/* You can add global styles to this file, and also import other style files */

@use 'sass:list';

$colores:(
  'principal': (#011019, #052F4D, #0B4D83, #1363B4, #1979E6, #4B8EEC, #80ADF4, #B2CAFA, #E6EDFE),
  'alternativo': (#190801, #4D1D05, #83370B, #B45613, #E67519, #EC9C4B, #F4BE80, #FADCB2, #FEF5E6),
  'rojo': (#190501, #4D0D05, #83150B, #B41813, #E61919, #EC534B, #F48A80, #FABCB2, #FEEAE6),
  'gris': (#1D2830, #323E49, #485461, #5C6775, #717D8E, #8A93A3, #A1A9BA, #B6BDCD, #CFD4E2),
  'blanco': (#EBEBEB, #EDEDED, #F0F0F0, #F2F2F2, #F5F5F5, #F7F7F7, #FAFAFA, #FCFCFC, #FFFFFF),
  'amarillo': (#6D5303, #9A7809, #C69C10, #E9BC1C, #ECC94B, #F2D978, #F7E7A6, #FCF4CF, #FFFFFF)
);

// Generar variables CSS
:root {
  @each $nombre, $tonos in $colores {
    @for $i from 1 through list.length($tonos) {
      --mlt-sys-#{$nombre}-#{$i}: #{list.nth($tonos, $i)};
    }
  }
}

// Generar clases CSS para color, background-color y border-color
@each $nombre, $tonos in $colores {
  @for $i from 1 through list.length($tonos) {
    .g--color-#{$nombre}-#{$i} {
      color: var(--mlt-sys-color-#{$nombre}-#{$i}) !important;
    }
    .g--background-color-#{$nombre}-#{$i} {
      background-color: var(--mlt-sys-color-#{$nombre}-#{$i}) !important;
    }
    .g--border-color-#{$nombre}-#{$i} {
      border-color: var(--mlt-sys-color-#{$nombre}-#{$i}) !important;
    }
  }
}
```

**📚 Explicación técnica - Sistema de Colores:**

**1. Estructura del mapa SASS:**
```scss
$colores: (
  'principal': (#color1, #color2, ..., #color9),
  'alternativo': (#color1, #color2, ..., #color9),
  // ... más paletas
);
```

- **Mapa anidado**: `$colores` contiene mapas internos
- **Claves string**: 'principal', 'alternativo' (nombres semánticos)
- **Valores listas**: Tuplas de 9 colores por paleta
- **Gradación**: Tonos del más oscuro (1) al más claro (9)

**2. Módulo sass:list:**
```scss
@use 'sass:list';
```

- **Reemplaza funciones deprecadas**:
  - ❌ Antiguo: `length()`, `nth()`
  - ✅ Moderno: `list.length()`, `list.nth()`
- **Namespace**: Evita conflictos de nombres
- **Motivo**: SASS deprecó las funciones globales en 2021

**3. Bucle @each para paletas:**
```scss
@each $nombre, $tonos in $colores {
  // $nombre = 'principal', 'alternativo', etc.
  // $tonos = (#011019, #052F4D, ...)
}
```

- **Desestructuración**: Extrae clave y valor del mapa
- **Iteración**: Recorre cada paleta automáticamente

**4. Bucle @for para tonos:**
```scss
@for $i from 1 through list.length($tonos) {
  --mlt-sys-#{$nombre}-#{$i}: #{list.nth($tonos, $i)};
}
```

- **Range**: `1 through 9` (9 colores por paleta)
- **list.nth()**: Accede al color en posición $i (1-indexed)
- **Interpolación `#{}`**: Inserta variables en nombres CSS
- **Resultado**:
  ```css
  --mlt-sys-principal-1: #011019;
  --mlt-sys-principal-2: #052F4D;
  /* ... hasta */
  --mlt-sys-principal-9: #E6EDFE;
  ```

**5. Clases de utilidad generadas:**
```scss
.g--color-#{$nombre}-#{$i} { color: var(--mlt-sys-color-#{$nombre}-#{$i}) !important; }
```

- **Prefijo `g--`**: "Global utility" (convención propia)
- **!important**: Garantiza prioridad sobre otros estilos
- **Total de clases**: 6 paletas × 9 tonos × 3 propiedades = **162 clases**
  - 54 clases `.g--color-*`
  - 54 clases `.g--background-color-*`
  - 54 clases `.g--border-color-*`

**6. Uso en HTML:**
```html
<div class="g--background-color-principal-5 g--color-blanco-9">
  Texto blanco sobre fondo azul medio
</div>
```

---

### Paso 3: Crear el sistema de tipografía (stylesFonts.scss)

Crea `src/stylesFonts.scss`:

```scss
/* Clases de fuentes generadas con SASS */

@use 'sass:list';

// Definir tamaños de fuente
$font-sizes: (10px, 12px, 14px, 16px, 18px, 20px, 22px, 24px, 26px, 28px, 30px);

// Generar variables CSS para tamaños de fuente
:root {
  @for $i from 1 through list.length($font-sizes) {
    --mlt-sys-font-size-#{$i}: #{list.nth($font-sizes, $i)};
  }
}

// Generar clases CSS para tamaños de fuente
@for $i from 1 through list.length($font-sizes) {
  .g--font-size-#{$i} {
    font-size: var(--mlt-sys-font-size-#{$i}) !important;
  }
}
```

**📚 Explicación técnica - Tipografía:**

**1. Lista de tamaños:**
```scss
$font-sizes: (10px, 12px, 14px, 16px, 18px, 20px, 22px, 24px, 26px, 28px, 30px);
```

- **Lista SASS**: Paréntesis, separados por comas
- **Progresión**: 2px de incremento (escala lineal)
- **Rango**: 10px (pequeño) a 30px (título grande)
- **Alternativa**: Podrías usar escala modular (1.2x cada nivel)

**2. Índices numerados:**
```scss
@for $i from 1 through list.length($font-sizes) {
  --mlt-sys-font-size-#{$i}: #{list.nth($font-sizes, $i)};
}
```

- **list.length($font-sizes)**: Retorna 11
- **list.nth($font-sizes, 1)**: Retorna 10px
- **list.nth($font-sizes, 11)**: Retorna 30px
- **Resultado**:
  ```css
  --mlt-sys-font-size-1: 10px;  /* Más pequeño */
  --mlt-sys-font-size-6: 20px;  /* Base (medio) */
  --mlt-sys-font-size-11: 30px; /* Más grande */
  ```

**3. Clases generadas (11 clases):**
```css
.g--font-size-1 { font-size: var(--mlt-sys-font-size-1) !important; }
.g--font-size-2 { font-size: var(--mlt-sys-font-size-2) !important; }
/* ... */
.g--font-size-11 { font-size: var(--mlt-sys-font-size-11) !important; }
```

**4. Uso práctico:**
```html
<p class="g--font-size-4">Texto normal (16px)</p>
<h3 class="g--font-size-7">Subtítulo (22px)</h3>
<h1 class="g--font-size-11">Título principal (30px)</h1>
```

---

### Paso 4: Crear el sistema de espaciado (stylesPadding.scss y stylesMargins.scss)

Crea `src/stylesPadding.scss`:

```scss
/* Clases de padding y margin generadas con SASS */

@use 'sass:list';

// Definir valores de padding
$paddings: (0px, 4px, 8px, 12px, 16px, 20px, 24px, 28px, 32px, 36px, 40px);

// Generar variables CSS para padding
:root {
  @for $i from 0 through list.length($paddings) - 1 {
    --mlt-sys-padding-#{$i}: #{list.nth($paddings, $i + 1)};
  }
}

// Generar clases CSS para padding general
@for $i from 0 through list.length($paddings) - 1 {
  .g--padding-#{$i} {
    padding: var(--mlt-sys-padding-#{$i}) !important;
  }
}

// Generar clases CSS para padding específico (top, bottom, right, left)
@for $i from 0 through list.length($paddings) - 1 {
  .g--padding-top-#{$i} {
    padding-top: var(--mlt-sys-padding-#{$i}) !important;
  }
  .g--padding-bottom-#{$i} {
    padding-bottom: var(--mlt-sys-padding-#{$i}) !important;
  }
  .g--padding-right-#{$i} {
    padding-right: var(--mlt-sys-padding-#{$i}) !important;
  }
  .g--padding-left-#{$i} {
    padding-left: var(--mlt-sys-padding-#{$i}) !important;
  }
}
```

Crea `src/stylesMargins.scss`:

```scss
/* Clases de margin generadas con SASS */

@use 'sass:list';

// Definir valores de margin
$margins: (0px, 4px, 8px, 12px, 16px, 20px, 24px, 28px, 32px, 36px, 40px);

// Generar variables CSS para margin
:root {
  @for $i from 0 through list.length($margins) - 1 {
    --mlt-sys-margin-#{$i}: #{list.nth($margins, $i + 1)};
  }
}

// Generar clases CSS para margin general
@for $i from 0 through list.length($margins) - 1 {
  .g--margin-#{$i} {
    margin: var(--mlt-sys-margin-#{$i}) !important;
  }
}

// Generar clases CSS para margin específico (top, bottom, right, left)
@for $i from 0 through list.length($margins) - 1 {
  .g--margin-top-#{$i} {
    margin-top: var(--mlt-sys-margin-#{$i}) !important;
  }
  .g--margin-bottom-#{$i} {
    margin-bottom: var(--mlt-sys-margin-#{$i}) !important;
  }
  .g--margin-right-#{$i} {
    margin-right: var(--mlt-sys-margin-#{$i}) !important;
  }
  .g--margin-left-#{$i} {
    margin-left: var(--mlt-sys-margin-#{$i}) !important;
  }
}
```

**📚 Explicación técnica - Espaciado:**

**1. Escala de espaciado:**
```scss
$paddings: (0px, 4px, 8px, 12px, 16px, 20px, 24px, 28px, 32px, 36px, 40px);
```

- **Progresión 4px**: Sistema de espaciado consistente
- **Inspirado en**: Material Design spacing scale (múltiplos de 4)
- **Rango**: 0 (sin padding) a 40px (espaciado muy grande)

**2. Índices desde 0:**
```scss
@for $i from 0 through list.length($paddings) - 1 {
  --mlt-sys-padding-#{$i}: #{list.nth($paddings, $i + 1)};
}
```

- **¿Por qué `$i + 1`?**:
  - SASS lists son **1-indexed**: `list.nth()` empieza en 1
  - Clases queremos que sean **0-indexed**: `.g--padding-0`
  - **Mapeo**: Índice 0 → lista posición 1 (0px)
- **Resultado**:
  ```css
  --mlt-sys-padding-0: 0px;   /* $i=0, posición 1 */
  --mlt-sys-padding-1: 4px;   /* $i=1, posición 2 */
  --mlt-sys-padding-10: 40px; /* $i=10, posición 11 */
  ```

**3. Clases direccionales:**
```scss
.g--padding-top-#{$i} { padding-top: var(--mlt-sys-padding-#{$i}) !important; }
```

- **Total de clases padding**: 11 valores × 5 variantes = **55 clases**
  - 11 × `.g--padding-*` (todas direcciones)
  - 11 × `.g--padding-top-*`
  - 11 × `.g--padding-bottom-*`
  - 11 × `.g--padding-right-*`
  - 11 × `.g--padding-left-*`
- **Total de clases margin**: Otras 55 clases
- **Gran total**: **110 clases de espaciado**

**4. Uso combinado:**
```html
<div class="g--padding-6 g--margin-bottom-3">
  Padding 24px en todas direcciones, margin-bottom 12px
</div>
```

---

### Paso 5: Crear el sistema de familias de fuentes (stylesFontFamilies.scss)

Crea `src/stylesFontFamilies.scss`:

```scss
/* Clases de familias de fuentes generadas con SASS */

// Definir familias de fuentes
$font-families: (
  'sans-serif': '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
  'serif': 'Palatino, "Palatino Linotype", "Book Antiqua", Georgia, "Times New Roman", Times, serif',
  'monospace': 'SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
  'default': '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
);

// Generar variables CSS para familias de fuentes
:root {
  @each $nombre, $familia in $font-families {
    --mlt-sys-font-family-#{$nombre}: #{$familia};
  }
}

// Generar clases CSS para familias de fuentes
@each $nombre, $familia in $font-families {
  .g--font-family-#{$nombre} {
    font-family: var(--mlt-sys-font-family-#{$nombre});
  }
}
```

**📚 Explicación técnica - Familias de Fuentes:**

**1. Mapa de fuentes:**
```scss
$font-families: (
  'sans-serif': '-apple-system, BlinkMacSystemFont, ...',
  'serif': 'Palatino, "Palatino Linotype", ...',
  // ...
);
```

- **Font stacks**: Listas de fuentes con fallbacks
- **Orden de prioridad**: Primera disponible se usa
- **System fonts**: `-apple-system` (macOS), `BlinkMacSystemFont` (Chrome macOS)

**2. Sans-serif (moderna, sin serifas):**
```scss
'-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
```

- **-apple-system**: San Francisco (macOS/iOS nativo)
- **Segoe UI**: Windows 10/11 nativa
- **Roboto**: Android, Material Design
- **Arial**: Fallback universal
- **sans-serif**: Fallback genérico del sistema

**3. Serif (clásica, con serifas):**
```scss
'Palatino, "Palatino Linotype", "Book Antiqua", Georgia, "Times New Roman", Times, serif'
```

- **Uso**: Textos largos, artículos, contenido editorial
- **Georgia**: Diseñada para web (legible en pantalla)
- **Times New Roman**: Periódicos, documentos formales

**4. Monospace (código, ancho fijo):**
```scss
'SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'
```

- **Uso**: Bloques de código, terminales, datos tabulares
- **SFMono**: Apple (Xcode, Terminal.app)
- **Consolas**: Windows/Visual Studio Code
- **Courier New**: Fallback clásico

**5. Uso:**
```html
<p class="g--font-family-sans-serif">Texto moderno y limpio</p>
<article class="g--font-family-serif">Artículo editorial</article>
<code class="g--font-family-monospace">const x = 42;</code>
```

---

### Paso 6: Importar todos los sistemas en main.ts

Edita `src/main.ts`:

```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
```

**Importante**: Angular automáticamente importa `styles.scss` desde `angular.json`, pero debemos importar los otros archivos SCSS.

Edita `src/styles.scss` y añade al final:

```scss
@use './stylesFonts.scss';
@use './stylesPadding.scss';
@use './stylesMargins.scss';
@use './stylesFontFamilies.scss';
```

**📚 Explicación técnica - Arquitectura de imports:**

**1. @use vs @import:**
```scss
// ❌ Antiguo (deprecado)
@import './stylesFonts.scss';

// ✅ Moderno
@use './stylesFonts.scss';
```

- **@use**: Carga el módulo UNA vez, crea namespace
- **@import**: Carga CADA vez que se usa (duplicación)
- **Motivo**: `@import` será eliminado de SASS en futuras versiones

**2. Orden de carga:**
```scss
// 1. Sistema de colores (ya en styles.scss)
@use 'sass:list';
$colores: (...);

// 2. Tipografía
@use './stylesFonts.scss';

// 3. Espaciado
@use './stylesPadding.scss';
@use './stylesMargins.scss';

// 4. Fuentes
@use './stylesFontFamilies.scss';
```

- **No hay dependencias**: Cada archivo es independiente
- **Cascada**: Todos cargan en `:root` (no hay conflictos)

**3. Compilación final:**

Después de compilar SASS → CSS, el navegador recibe:

```css
:root {
  /* 54 variables de colores */
  --mlt-sys-principal-1: #011019;
  /* ... */
  
  /* 11 variables de fuentes */
  --mlt-sys-font-size-1: 10px;
  /* ... */
  
  /* 11 variables de padding */
  --mlt-sys-padding-0: 0px;
  /* ... */
  
  /* 11 variables de margin */
  --mlt-sys-margin-0: 0px;
  /* ... */
  
  /* 4 variables de familias */
  --mlt-sys-font-family-sans-serif: ...;
  /* ... */
}

/* 162 clases de color */
.g--color-principal-1 { color: var(--mlt-sys-principal-1) !important; }
/* ... */

/* 11 clases de tipografía */
.g--font-size-1 { font-size: var(--mlt-sys-font-size-1) !important; }
/* ... */

/* 55 clases de padding + 55 de margin = 110 clases */
.g--padding-0 { padding: var(--mlt-sys-padding-0) !important; }
/* ... */

/* 4 clases de familias */
.g--font-family-sans-serif { font-family: ...; }
/* ... */
```

**Total:** ~287 clases de utilidad generadas automáticamente

---

### Paso 7: Generar componente MyPanel configurable

```powershell
ng generate component components/myPanel
```

Edita `src/app/components/mypanel/mypanel.ts`:

```typescript
import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface MyPanelConfig {
  title: string;
  subtitle?: string;
  body: string;
  imageUrl?: string;
  backgroundColor?: string;
  titleColor?: string;
  subtitleColor?: string;
  bodyColor?: string;
  padding?: string;
  titleFontSize?: string;
  subtitleFontSize?: string;
  bodyFontSize?: string;
  showBorder?: boolean;
}

@Component({
  selector: 'app-my-panel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './myPanel.html',
  styleUrl: './myPanel.scss'
})
export class MyPanelComponent {
  config = input.required<MyPanelConfig>();
}
```

**📚 Explicación técnica - Componente Configurable:**

**1. Interface MyPanelConfig:**
```typescript
export interface MyPanelConfig {
  title: string;              // Requerido
  subtitle?: string;          // Opcional
  backgroundColor?: string;   // Clase CSS (ej: 'g--background-color-principal-5')
  // ...
}
```

- **Propiedades string**: Almacenan **nombres de clases CSS**
- **No valores directos**: No `backgroundColor: '#0056b8'`
- **Ventaja**: Componente no acopla con valores, usa sistema de utilidades

**2. input.required<>():**
```typescript
config = input.required<MyPanelConfig>();
```

- **Signals API** (Angular 17+): Reemplaza `@Input()`
- **required**: Componente padre DEBE pasar `config`
- **Tipo genérico**: TypeScript valida la estructura

**3. Defaults en template:**
```html
[class]="'panel ' + (config().backgroundColor || 'g--background-color-blanco-9')"
```

- **Operador ||**: Si `backgroundColor` es undefined, usa default
- **Concatenación**: Combina clases fijas + dinámicas

Edita `src/app/components/mypanel/myPanel.html`:

```html
<article 
  [class]="'panel ' + (config().backgroundColor || 'g--background-color-blanco-9') + ' ' + (config().padding || 'g--padding-6')">
  
  @if (config().showBorder) {
    <div class="g--border-color-principal-5 border-highlight"></div>
  }
  
  <div class="panel-content">
    <h2 
      [class]="'panel-title ' + (config().titleColor || 'g--color-principal-5') + ' ' + (config().titleFontSize || 'g--font-size-7') + ' g--font-family-sans-serif g--margin-bottom-2'">
      {{ config().title }}
    </h2>
    
    @if (config().subtitle) {
      <h3 
        [class]="'panel-subtitle ' + (config().subtitleColor || 'g--color-principal-3') + ' ' + (config().subtitleFontSize || 'g--font-size-5') + ' g--font-family-sans-serif g--margin-bottom-3'">
        {{ config().subtitle }}
      </h3>
    }
    
    @if (config().imageUrl) {
      <div class="panel-image g--margin-bottom-4">
        <img [src]="config().imageUrl" [alt]="config().title" />
      </div>
    }
    
    <div 
      [class]="'panel-body ' + (config().bodyColor || 'g--color-gris-4') + ' ' + (config().bodyFontSize || 'g--font-size-4') + ' g--font-family-sans-serif'">
      {{ config().body }}
    </div>
  </div>
</article>
```

**📚 Explicación técnica - Template Dinámico:**

**1. Property binding [class]:**
```html
[class]="'panel ' + (config().backgroundColor || 'g--background-color-blanco-9') + ' ' + (config().padding || 'g--padding-6')"
```

- **Concatenación de strings**: Une clases fijas + dinámicas
- **Defaults inline**: `|| 'valor-por-defecto'`
- **Resultado HTML**:
  ```html
  <article class="panel g--background-color-blanco-9 g--padding-6">
  ```

**2. Control flow @if:**
```html
@if (config().showBorder) {
  <div class="g--border-color-principal-5 border-highlight"></div>
}
```

- **Nuevo en Angular 17**: Reemplaza `*ngIf`
- **Sintaxis**: `@if (condición) { template }`
- **Ventaja**: Más legible, mejor performance

**3. Uso en App:**

Edita `src/app/app.ts`:

```typescript
import { Component } from '@angular/core';
import { MyPanelComponent, MyPanelConfig } from './components/mypanel/mypanel';

@Component({
  selector: 'app-root',
  imports: [MyPanelComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  panelConfig: MyPanelConfig = {
    title: 'Panel Personalizado',
    subtitle: 'Usando clases de utilidad SASS',
    body: 'Este panel demuestra cómo combinar múltiples clases de utilidad generadas automáticamente.',
    backgroundColor: 'g--background-color-principal-9',
    titleColor: 'g--color-principal-1',
    titleFontSize: 'g--font-size-9',
    padding: 'g--padding-8',
    showBorder: true
  };
}
```

Edita `src/app/app.html`:

```html
<h1>Sistema de Utilidades SASS</h1>

<app-my-panel [config]="panelConfig" />
```

---

### Paso 8: Ejecutar el servidor de desarrollo

```powershell
ng serve
```

Abre http://localhost:4200

**📚 Explicación técnica:**
- Verás un panel con estilos aplicados dinámicamente
- Inspecciona con DevTools:
  - Busca variables CSS `--mlt-sys-*` en `:root`
  - Encuentra clases `.g--*` aplicadas
  - Observa cómo los defaults se aplican si no se pasa configuración

---

## Conceptos Clave Demostrados

✅ **@for loops**: Iteración numérica para generar clases  
✅ **@each loops**: Iteración sobre mapas y listas  
✅ **sass:list module**: Funciones modernas de listas  
✅ **Custom properties (--var)**: Variables CSS en runtime  
✅ **Interpolación #{}**: Construcción dinámica de selectores  
✅ **Utility-first CSS**: Sistema similar a Tailwind CSS  
✅ **Componentes configurables**: Props dinámicas con defaults  

---

## Arquitectura del Sistema de Utilidades

### Comparación: SASS vs CSS Manual

| Aspecto | CSS Manual | SASS Generado |
|---------|-----------|---------------|
| **Líneas de código** | ~1500 líneas CSS | ~150 líneas SASS |
| **Mantenimiento** | Editar 287 clases a mano | Cambiar 1 variable |
| **Consistencia** | Propensa a errores | Garantizada por código |
| **Escalabilidad** | Difícil añadir nuevos valores | Añadir 1 item a lista |
| **Ejemplo** | Editar `.g--padding-1` hasta `.g--padding-10` | Editar `$paddings` |

### Flujo de Compilación

```
1. SASS Source (.scss)
   ├─ $colores: (...)
   ├─ @for $i from 1 through 9
   └─ @each $nombre, $tonos

2. SASS Compiler (Dart Sass)
   ├─ Evalúa bucles
   ├─ Interpola variables
   └─ Expande código

3. CSS Output (.css)
   ├─ :root { --mlt-sys-principal-1: #011019; }
   ├─ .g--color-principal-1 { color: ...; }
   └─ 287 clases generadas

4. Angular Build
   ├─ styles.css incluido en bundle
   └─ Inyectado en <head>
```

---

## SASS Features Avanzadas Utilizadas

### 1. @use (Módulos)
```scss
@use 'sass:list';  // Importa módulo con namespace
@use './stylesFonts.scss';  // Importa archivo local
```

**Beneficios:**
- **Namespace**: Evita conflictos (`list.length()` vs `string.length()`)
- **Carga única**: Archivo se procesa solo una vez
- **Privacidad**: Variables con `_` no se exportan

### 2. @for (Bucles Numéricos)
```scss
@for $i from 1 through 10 {
  .item-#{$i} { order: $i; }
}
```

**Variantes:**
- `from X through Y`: Incluye Y (1, 2, 3, ..., 10)
- `from X to Y`: Excluye Y (1, 2, 3, ..., 9)

### 3. @each (Iteradores)
```scss
@each $color in (red, green, blue) {
  .bg-#{$color} { background: $color; }
}

@each $key, $value in ('sm': 640px, 'md': 768px) {
  @media (min-width: $value) { ... }
}
```

**Ventaja:** Más expresivo que @for para listas nombradas

### 4. Interpolación #{}
```scss
$nombre: 'principal';
.g--color-#{$nombre}-1 { }  // .g--color-principal-1
```

**Usos:**
- **Selectores**: `.class-#{$var}`
- **Propiedades**: `#{$prop}: value`
- **Valores**: `url('#{$path}/image.png')`

### 5. list.nth() y list.length()
```scss
$lista: (10px, 20px, 30px);
list.length($lista)  // 3
list.nth($lista, 1)  // 10px (1-indexed!)
list.nth($lista, 2)  // 20px
```

**Truco:** Mapear índices 0-based a listas 1-based
```scss
@for $i from 0 through 10 {
  $valor: list.nth($lista, $i + 1);  // Ajuste +1
}
```

---

## Comparación con Otros Sistemas

### vs Tailwind CSS

| Característica | SASS Custom | Tailwind |
|----------------|-------------|----------|
| **Setup** | Archivos SCSS manuales | npm install, config |
| **Clases** | Nombres custom (`g--color-principal-5`) | Convenciones Tailwind (`bg-blue-500`) |
| **Tamaño CSS** | ~50KB (287 clases) | ~3MB sin purge, ~10KB purgado |
| **Control total** | ✅ Defines TODO | ❌ Limitado a config |
| **IntelliSense** | ❌ Sin autocompletado | ✅ Plugin VSCode |
| **Curva aprendizaje** | SASS + CSS | Memorizar clases Tailwind |

**Cuándo usar SASS custom:**
- Proyecto pequeño/mediano
- Necesitas nomenclatura propia
- Ya usas SASS (no quieres añadir Tailwind)

**Cuándo usar Tailwind:**
- Proyecto grande con equipo
- Velocidad de desarrollo crítica
- Aceptas convenciones de Tailwind

---

### vs Bootstrap

| Característica | SASS Custom | Bootstrap |
|----------------|-------------|-----------|
| **Componentes** | ❌ Solo utilidades | ✅ Navbar, Modal, etc. |
| **Grid** | ❌ Debes crearlo | ✅ Flexbox grid incluido |
| **JS** | ❌ Sin JavaScript | ⚠️ jQuery deprecado |
| **Tamaño** | ~50KB | ~150KB (CSS + JS) |
| **Personalización** | ✅ Total libertad | ⚠️ Variables SASS limitadas |

**Cuándo usar SASS custom:**
- Solo necesitas utilidades (no componentes UI)
- Diseño único (no look Bootstrap)

**Cuándo usar Bootstrap:**
- Prototipado rápido
- Necesitas componentes pre-hechos
- Diseño corporativo estándar

---

## Mejoras Futuras Posibles

### 1. Clases Responsive
```scss
$breakpoints: ('sm': 640px, 'md': 768px, 'lg': 1024px);

@each $name, $width in $breakpoints {
  @media (min-width: $width) {
    @for $i from 1 through 11 {
      .#{$name}\:g--font-size-#{$i} {
        font-size: var(--mlt-sys-font-size-#{$i}) !important;
      }
    }
  }
}
```

**Resultado:**
```html
<p class="g--font-size-4 md:g--font-size-6 lg:g--font-size-8">
  Responsive typography
</p>
```

### 2. Dark Mode
```scss
:root {
  --mlt-sys-principal-1: #011019;  // Light mode
}

:root[data-theme="dark"] {
  --mlt-sys-principal-1: #E6EDFE;  // Invertir tonos
}
```

### 3. Spacing Vertical/Horizontal
```scss
.g--margin-x-4 { margin-left: 16px; margin-right: 16px; }
.g--margin-y-4 { margin-top: 16px; margin-bottom: 16px; }
```

### 4. Hover/Focus States
```scss
.g--color-principal-5\:hover:hover {
  color: var(--mlt-sys-principal-5) !important;
}
```

---

## Debugging y Problemas Comunes

### Problema 1: Variables CSS no funcionan

**Síntoma:**
```css
.g--color-principal-1 { color: var(--mlt-sys-principal-1) !important; }
/* Pero --mlt-sys-principal-1 no existe */
```

**Causa:** Typo en nombre de variable

**Solución:**
- Verifica `:root` en DevTools → Computed
- Busca errores de compilación SASS
- Asegura que `@use` importa correctamente

### Problema 2: Clases generadas incorrectas

**Síntoma:**
```css
.g--color-principal-undefined { ... }
```

**Causa:** `list.nth()` fuera de rango

**Solución:**
```scss
// ❌ Incorrecto
@for $i from 0 through list.length($colores) {
  $color: list.nth($colores, $i);  // Índice 0 no existe
}

// ✅ Correcto
@for $i from 1 through list.length($colores) {
  $color: list.nth($colores, $i);  // Índice 1-based
}
```

### Problema 3: Orden de carga CSS

**Síntoma:** Clases no aplican, !important no funciona

**Causa:** Otro archivo CSS sobrescribe

**Solución:**
- Verifica orden en `angular.json` → `styles`:
  ```json
  "styles": [
    "src/styles.scss",  // Primero
    "src/other.scss"    // Después
  ]
  ```
- Aumenta especificidad:
  ```scss
  .panel.g--padding-6 { padding: 24px !important; }
  ```

---

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 21.1.0.

## Development server

To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
