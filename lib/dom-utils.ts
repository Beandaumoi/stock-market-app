/**
 * Utility functions for safe DOM operations
 */

export const safeDOMOperation = (operation: () => void, errorMessage?: string) => {
  try {
    operation();
  } catch (error) {
    console.warn(errorMessage || 'DOM operation failed:', error);
  }
};

export const safeRemoveChild = (parent: Node, child: Node) => {
  try {
    if (parent && child && parent.contains(child)) {
      parent.removeChild(child);
    }
  } catch (error) {
    console.warn('Failed to remove child node:', error);
  }
};

export const safeAppendChild = (parent: Node, child: Node) => {
  try {
    if (parent && child) {
      parent.appendChild(child);
    }
  } catch (error) {
    console.warn('Failed to append child node:', error);
  }
};

export const safeClearHTML = (element: HTMLElement) => {
  try {
    if (element && element.isConnected) {
      element.innerHTML = '';
    }
  } catch (error) {
    console.warn('Failed to clear element HTML:', error);
  }
};

export const isElementInDOM = (element: HTMLElement): boolean => {
  return element && element.isConnected && element.parentNode !== null;
};