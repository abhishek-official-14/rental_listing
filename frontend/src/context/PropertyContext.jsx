import React, { createContext, useState, useContext } from 'react';
import { api } from '../services/api';

const PropertyContext = createContext({});

export const useProperties = () => useContext(PropertyContext);

export const PropertyProvider = ({ children }) => {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    propertyType: '',
    foodOption: '',
    minPrice: 0,
    maxPrice: 100000,
    location: ''
  });

  const fetchProperties = async (params = {}) => {
    setLoading(true);
    try {
      const data = await api.getProperties({ ...filters, ...params });
      setProperties(data);
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const addProperty = async (propertyData) => {
    try {
      const newProperty = await api.addProperty(propertyData);
      setProperties([newProperty, ...properties]);
      return newProperty;
    } catch (error) {
      console.error('Error adding property:', error);
      throw error;
    }
  };

  const updateProperty = async (id, updates) => {
    try {
      const updated = await api.updateProperty(id, updates);
      setProperties(properties.map(p => p.id === id ? updated : p));
      return updated;
    } catch (error) {
      console.error('Error updating property:', error);
      throw error;
    }
  };

  const deleteProperty = async (id) => {
    try {
      await api.deleteProperty(id);
      setProperties(properties.filter(p => p.id !== id));
    } catch (error) {
      console.error('Error deleting property:', error);
      throw error;
    }
  };

  const getOwnerProperties = (ownerId) => {
    return properties.filter(p => p.ownerId === ownerId);
  };

  const value = {
    properties,
    loading,
    filters,
    setFilters,
    fetchProperties,
    addProperty,
    updateProperty,
    deleteProperty,
    getOwnerProperties
  };

  return (
    <PropertyContext.Provider value={value}>
      {children}
    </PropertyContext.Provider>
  );
};