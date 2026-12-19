
import { createContext, useContext, useState } from "react";

const AssistantContext = createContext(null);

export function AssistantProvider({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Open assistant with an optional product
  const openAssistant = (product = null) => {
    setSelectedProduct(product);
    setIsOpen(true);
  };

  // Close assistant
  const closeAssistant = () => {
    setIsOpen(false);
  };

  return (
    <AssistantContext.Provider
      value={{
        isOpen,
        selectedProduct,
        openAssistant,
        closeAssistant,
      }}
    >
      {children}
    </AssistantContext.Provider>
  );
}

export function useAssistant() {
  const context = useContext(AssistantContext);

  if (!context) {
    throw new Error(
      "useAssistant must be used inside an AssistantProvider"
    );
  }

  return context;
}
