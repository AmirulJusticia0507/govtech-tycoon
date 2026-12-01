declare module 'leaflet' {
  export type LatLngExpression = [number, number]
  export type LatLngBoundsExpression = [[number, number], [number, number]]
  export interface LeafletMap {
    fitBounds(bounds: LatLngBoundsExpression, options?: { padding?: [number, number] }): this
    getBounds(): { getWest(): number; getEast(): number; getSouth(): number; getNorth(): number }
    getSize(): { x: number; y: number }
    getZoom(): number
    invalidateSize(): this
    on(events: string, handler: () => void): this
    remove(): void
  }
  export interface Layer { addTo(map: LeafletMap): this; remove(): this }
  export interface TileLayer extends Layer {}
  export interface ImageOverlay extends Layer { on(event: 'load' | 'error', handler: () => void): this; setUrl(url: string): this; setBounds(bounds: LatLngBoundsExpression): this }
  export interface CircleMarker extends Layer {
    bindTooltip(content: string, options?: { direction?: 'top'; offset?: [number, number]; opacity?: number; permanent?: boolean; sticky?: boolean }): this
    on(event: 'click', handler: () => void): this
    setLatLng(latlng: LatLngExpression): this
    setStyle(style: { color?: string; fillColor?: string; fillOpacity?: number; opacity?: number; radius?: number; weight?: number }): this
  }
  export interface LayerGroup extends Layer { addLayer(layer: CircleMarker): this; clearLayers(): this }
  export function map(element: HTMLElement, options?: { zoomControl?: boolean; attributionControl?: boolean; minZoom?: number; maxZoom?: number }): LeafletMap
  export function tileLayer(url: string, options?: { attribution?: string; maxZoom?: number; minZoom?: number; noWrap?: boolean }): TileLayer
  export function imageOverlay(url: string, bounds: LatLngBoundsExpression, options?: { opacity?: number; interactive?: boolean; pane?: string }): ImageOverlay
  export function circleMarker(latlng: LatLngExpression, options?: { color?: string; fillColor?: string; fillOpacity?: number; radius?: number; weight?: number }): CircleMarker
  export function layerGroup(): LayerGroup
}
