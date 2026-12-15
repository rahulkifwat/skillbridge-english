// Recording messages for the sample lesson. Kept outside the component so they can be tested.

export const RECORDING_ERRORS = {
  unsupported: "Este navegador no permite grabar audio.",
  denied: "Permite el acceso al micrófono en tu navegador para grabar tu voz.",
  notFound: "No encontramos un micrófono conectado a este equipo.",
  failed: "No se pudo iniciar la grabación. Intenta de nuevo.",
};

// Maps a getUserMedia error to one of the messages above.
export function recordingErrorKey(error) {
  if (error?.name === "NotAllowedError" || error?.name === "SecurityError") return "denied";
  if (error?.name === "NotFoundError" || error?.name === "OverconstrainedError") return "notFound";
  if (error?.name === "NotSupportedError") return "unsupported";
  return "failed";
}
