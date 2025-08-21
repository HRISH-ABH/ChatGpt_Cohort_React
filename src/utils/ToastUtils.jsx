import { toast } from "react-toastify";

const getToastConfig = (type, customOptions = {}) => {
  const isMobile = window.innerWidth <= 768;

  const baseConfig = {
    position: isMobile ? "top-center" : "top-right",
    autoClose: 5000, // Increased time for user exists message
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "light",
    limit: 1,
  };

  const icons = {
    success: "🎉",
    error: "❌",
    warning: "⚠️",
    info: "ℹ️",
  };

  return {
    ...baseConfig,
    ...customOptions,
    icon: customOptions.icon || icons[type] || "📝",
  };
};

export const showToast = (message, type = "success", customOptions = {}) => {
  const config = getToastConfig(type, customOptions);

  const ToastContent = ({ closeToast }) => (
    <div className="flex flex-col gap-2">
      <div>{message}</div>
      {customOptions.action && (
        <button
          onClick={() => {
            customOptions.action.onClick();
            closeToast();
          }}
          className="bg-blue-500 text-white px-4 py-1 rounded text-sm hover:bg-blue-600 transition-colors self-start mt-1"
        >
          {customOptions.action.label}
        </button>
      )}
    </div>
  );

  switch (type) {
    case "success":
      toast.success(customOptions.action ? <ToastContent /> : message, config);
      break;
    case "error":
      toast.error(customOptions.action ? <ToastContent /> : message, config);
      break;
    case "warning":
      toast.warning(customOptions.action ? <ToastContent /> : message, config);
      break;
    case "info":
      toast.info(customOptions.action ? <ToastContent /> : message, config);
      break;
    default:
      toast(customOptions.action ? <ToastContent /> : message, config);
  }
};
