import { configureStore } from '@reduxjs/toolkit'
import { libraryReducer } from './slices/librarySlice'
import { sectionReducer } from './slices/sectionSlice'
import { shelfReducer } from './slices/shelfSlice'
import { categoriesReducer } from './slices/categorySlice'
import { authorsReducer } from './slices/ِAuthorSlice'
import { booksReducer } from './slices/bookSlice'
import { borrowersReducer } from './slices/borrowersSlice'
import { borrowingsReducer } from './slices/borrowingSlice'






export const store = configureStore({
  reducer: {
    library: libraryReducer,
    section: sectionReducer,
    shelf: shelfReducer,
    categories: categoriesReducer,
    authors: authorsReducer,
    books: booksReducer,
    borrowers:borrowersReducer,
    borrowings:borrowingsReducer,
  },
})