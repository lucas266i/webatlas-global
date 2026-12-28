# WebAtlas Global
Directorio independiente de páginas web. Mantiene las 243 fichas originales, búsqueda local y por URL, favoritos, historial, filtros y descubrimiento complementario en Wikidata.
- Catálogo original: public/data/seed.json
- Taxonomía: 115 categorías adicionales y 1.150 subcategorías; las categorías originales se conservan.
- Descubrimiento: GitHub Actions cada día a las 11:17 UTC (06:17 Colombia), con ejecución manual desde Actions. Meta 100 dominios nuevos únicos por día UTC; si la fuente o la red falla, se informa el resultado real.
- Verificación: Wikidata P856 (sitio oficial), país P17, deduplicación de hostname, respuesta HTTP 2xx HTML y registro de fecha. La verificación no garantiza seguridad, reputación, contenido exacto o disponibilidad futura. Los metadatos automáticos son orientativos.
- Datos persistentes: public/data/discovered.json, status.json, history.json y state.json. La web lee esos datos del repositorio público, con copia local de respaldo.
- Manual: Actions → Descubrir sitios web → Run workflow. No se necesita token en el navegador.
- Despliegue: Vercel Hobby, sin dependencias de pago, carpeta public.
