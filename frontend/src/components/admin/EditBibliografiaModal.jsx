import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Plus, X, Link as LinkIcon } from 'lucide-react'

export default function EditBibliografiaModal({ open, onOpenChange, item, onSave }) {
  const [form, setForm] = useState({ titulo: '', autor: '', url: '', enlaces: [] })
  const [newLink, setNewLink] = useState({ nombre: '', url: '' })

  useEffect(() => {
    if (open) {
      setForm(item ? { ...item, enlaces: item.enlaces || [] } : { titulo: '', autor: '', url: '', enlaces: [] })
      setNewLink({ nombre: '', url: '' })
    }
  }, [item, open])

  const handleAddLink = () => {
    if (!newLink.nombre.trim() || !newLink.url.trim()) return
    setForm((prev) => ({
      ...prev,
      enlaces: [...prev.enlaces, { ...newLink }],
    }))
    setNewLink({ nombre: '', url: '' })
  }

  const handleRemoveLink = (index) => {
    setForm((prev) => ({
      ...prev,
      enlaces: prev.enlaces.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.titulo.trim()) return
    onSave(form)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onClose={() => onOpenChange(false)}>
        <DialogHeader>
          <DialogTitle>{item ? 'Editar Bibliografía' : 'Agregar Bibliografía'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="b-titulo">Título</Label>
            <Input id="b-titulo" value={form.titulo} onChange={(e) => setForm({ ...form, titulo: e.target.value })} required />
          </div>
          <div className="space-y-2">
            <Label htmlFor="b-autor">Autor</Label>
            <Input id="b-autor" value={form.autor} onChange={(e) => setForm({ ...form, autor: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="b-url">URL principal (opcional)</Label>
            <Input id="b-url" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="https://..." />
          </div>

          <div className="space-y-3 pt-2 border-t">
            <Label className="flex items-center gap-2">
              <LinkIcon className="h-4 w-4" />
              Enlaces adicionales
            </Label>
            
            {/* Lista de enlaces */}
            {form.enlaces.length > 0 && (
              <div className="space-y-2">
                {form.enlaces.map((link, idx) => (
                  <div key={idx} className="flex items-center gap-2 p-2 rounded-md bg-muted/50 border border-border/50">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{link.nombre}</p>
                      <p className="text-xs text-muted-foreground truncate">{link.url}</p>
                    </div>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="h-7 w-7 shrink-0"
                      onClick={() => handleRemoveLink(idx)}
                    >
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
            )}

            {/* Agregar nuevo enlace */}
            <div className="space-y-2 p-3 rounded-md border border-dashed border-border">
              <Input
                placeholder="Nombre del enlace (ej: PDF en Drive, Versión online)"
                value={newLink.nombre}
                onChange={(e) => setNewLink({ ...newLink, nombre: e.target.value })}
              />
              <Input
                placeholder="URL (https://...)"
                value={newLink.url}
                onChange={(e) => setNewLink({ ...newLink, url: e.target.value })}
              />
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={handleAddLink}
                disabled={!newLink.nombre.trim() || !newLink.url.trim()}
                className="w-full"
              >
                <Plus className="h-4 w-4 mr-1" />
                Agregar enlace
              </Button>
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
            <Button type="submit">Guardar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
