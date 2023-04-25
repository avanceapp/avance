export type ClerkPublicMetadata<
  K extends string | number | symbol = string,
  T = unknown
> = Record<K, T>
