export const getItems = async (key: string) => {
  try {
    const response = await fetch(`/api/items/${key}`);
    if (!response.ok) throw new Error('Failed to fetch items');
    return await response.json();
  } catch (error) {
    console.error('Error fetching items:', error);
    return [];
  }
};

export const addItem = async (key: string, item: any) => {
  try {
    const response = await fetch(`/api/items/${key}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(item),
    });
    if (!response.ok) throw new Error('Failed to add item');
    return await response.json();
  } catch (error) {
    console.error('Error adding item:', error);
    throw error;
  }
};

export const updateItem = async (key: string, id: string, item: any) => {
  try {
    const response = await fetch(`/api/items/${key}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(item),
    });
    if (!response.ok) throw new Error('Failed to update item');
    return await response.json();
  } catch (error) {
    console.error('Error updating item:', error);
    throw error;
  }
};

export const deleteItem = async (key: string, id: string) => {
  try {
    const response = await fetch(`/api/items/${key}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) throw new Error('Failed to delete item');
  } catch (error) {
    console.error('Error deleting item:', error);
    throw error;
  }
};
