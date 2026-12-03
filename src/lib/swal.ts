import Swal from 'sweetalert2';

const baseClasses = {
  popup: 'voyage-swal-popup',
  title: 'voyage-swal-title',
  htmlContainer: 'voyage-swal-html',
  confirmButton: 'voyage-swal-confirm',
  cancelButton: 'voyage-swal-cancel',
};

export const showToast = (
  title: string,
  icon: 'success' | 'info' | 'warning' | 'error' = 'success',
) => {
  return Swal.fire({
    toast: true,
    position: 'bottom-end',
    showConfirmButton: false,
    timer: 2600,
    timerProgressBar: true,
    icon,
    title,
    customClass: {
      popup: 'voyage-swal-toast',
      title: 'text-sm font-semibold text-text',
    },
  });
};

export const confirmAction = async ({
  title,
  text,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  destructive = false,
}: {
  title: string;
  text: string;
  confirmText?: string;
  cancelText?: string;
  destructive?: boolean;
}): Promise<boolean> => {
  const result = await Swal.fire({
    title,
    text,
    icon: destructive ? 'warning' : 'question',
    showCancelButton: true,
    confirmButtonText: confirmText,
    cancelButtonText: cancelText,
    reverseButtons: true,
    allowOutsideClick: true,
    allowEscapeKey: true,
    buttonsStyling: false,
    customClass: {
      ...baseClasses,
      confirmButton: destructive
        ? 'voyage-swal-confirm voyage-swal-confirm-danger'
        : 'voyage-swal-confirm',
    },
  });
  return result.isConfirmed;
};

export const showSuccessDialog = (title: string, text: string) => {
  return Swal.fire({
    title,
    text,
    icon: 'success',
    confirmButtonText: 'Done',
    allowOutsideClick: true,
    allowEscapeKey: true,
    buttonsStyling: false,
    customClass: baseClasses,
  });
};
