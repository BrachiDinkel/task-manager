export type SnackbarVariant = "success" | "error" | "info";

export type SnackbarMessage = {
  id: string;
  text: string;
  variant?: SnackbarVariant;
};
