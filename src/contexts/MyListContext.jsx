import React, { createContext, useState, useEffect, useContext } from 'react';

const MyListContext = createContext();

export const useMyList = () => useContext(MyListContext);

export const MyListProvider = ({ children }) => {
    const [myList, setMyList] = useState(() => {
        const saved = localStorage.getItem('netflix_mylist');
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem('netflix_mylist', JSON.stringify(myList));
    }, [myList]);

    const addToMyList = (item) => {
        setMyList((prev) => {
            if (prev.some(i => i.id === item.id)) return prev;
            return [...prev, item];
        });
    };

    const removeFromMyList = (id) => {
        setMyList((prev) => prev.filter(item => item.id !== id));
    };

    const isInMyList = (id) => {
        return myList.some(item => item.id === id);
    };

    return (
        <MyListContext.Provider value={{ myList, addToMyList, removeFromMyList, isInMyList }}>
            {children}
        </MyListContext.Provider>
    );
};
