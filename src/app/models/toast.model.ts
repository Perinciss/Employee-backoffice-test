export type ToastVariant = 'edit' | 'delete' | 'success';

export interface ToastMessage {
  id: number;
  variant: ToastVariant;
  title: string;
  message: string;
}
