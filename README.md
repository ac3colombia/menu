# Menú común de AC3

Botón flotante con el símbolo de AC3 que abre la lista de servicios de AC3 (capítulo de OpenStreetMap en Colombia), más los anuncios vigentes (mapatones, State of the Map, convocatorias).

## Ponerlo en una página

Antes de `</body>`:

```html
<script src="https://ac3colombia.github.io/menu/ac3-menu.js" defer></script>
```

Para cambiar la esquina: `data-posicion="abajo-derecha"` (también `arriba-izquierda` y `arriba-derecha`).

## Cambiar servicios o anuncios

Solo se edita `servicios.json` (se puede desde la web de GitHub). Todos los visores lo leen al cargar.

- `grupos`: cada grupo con su `titulo` e `items` (`nombre`, `url`, `desc`).
- `anuncios`: cada uno con `titulo`, `texto`, `url` y, opcionales, `desde` y `hasta` (AAAA-MM-DD). Fuera de esas fechas no se muestra.

Ejemplo de anuncio:

```json
{"titulo": "Mapatón de aceras", "texto": "Sábado 10 a. m., Paloquemao", "url": "https://www.ac3.org.co/", "desde": "2027-01-05", "hasta": "2027-01-20"}
```

## Privacidad

No usa cookies ni rastrea a nadie: solo descarga `servicios.json` y el logo desde este sitio. Al pie enlaza la [política de tratamiento de datos de AC3](https://www.ac3.org.co/quienes-somos/tratamiento-de-datos-personales/) (Ley 1581 de 2012).

## Íconos

Cada servicio de `servicios.json` puede llevar `"icono": "iconos/<nombre>.png"` (64×64). El menú lo muestra a la izquierda del nombre. Los íconos propios de AC3 son de la familia v2 (fondo azul, dibujo blanco y punto coral); los SVG de origen están en Dropbox, en 44-infraestructura-ti/favicons/v2.
