export type Burst = number

declare module 'claude-code' {
  interface PluginState {
    'christmas-theme': { burst: Shaped<Burst> }
  }
}
