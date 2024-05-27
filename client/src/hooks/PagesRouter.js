import React, { Component } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Home from '../pages/Home'
import About from '../pages/About'
import Contacts from '../pages/Contacts'
import Articles from '../pages/Articles'
import { ArticleWithParams } from '../pages/Article'

import MarkdownEditor, { MarkdownEditorWithParams } from '../pages/MarkdownEditor'

export default class PagesRouter extends Component {
  render() {
    return (
      <>
        <BrowserRouter>
            <Routes>
                <Route path="*" element={<Home />}/>

                <Route exact path='/' element={<Home />}/>

                <Route exact path='/about' element={<About />}/>

                <Route exact path='/contacts' element={<Contacts />}/>

                <Route exact path='/articles' element={<Articles />}/>

                <Route path="/article/:id" element={<ArticleWithParams />} />

                <Route path="/mdeditor" element={<MarkdownEditor />} />

                <Route path="/mdeditor/:id" element={<MarkdownEditorWithParams />} />

                {/* <Route
                  path="/admin"
                  element={
                    <ProtectedRoute isAuthenticated={isAuthenticated} userRole={userRole} requiredRole="admin">
                      <Admin />
                    </ProtectedRoute>
                  } /> */}
                
            </Routes>
        </BrowserRouter>

        
      </>
    )
  }
}

