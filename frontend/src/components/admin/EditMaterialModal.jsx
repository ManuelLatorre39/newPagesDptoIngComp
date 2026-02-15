import { useState, useEffect, useRef } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/context/AuthContext'
import { uploadFile } from '@/services/api'
import { toast } from 'sonner'
import { Upload, Loader2, Plus, X, Link as LinkIcon } from 'lucide-react'

export default function EditMaterialModal({ open, onOpenChange, subjectId, material, onSave }) {
  const [form, setForm] = useState({ nombre: '', tipo: 'pdf', url: '', videoType: '', enlaces: [] })
  const [uploading, setUploading] = useState(false)
  const [newLink, setNewLink] = useState({ nombre: '', url: '' })
  const fileRef = useRef(null)
  const { password } = useAuth()

  useEffect(() => {
    if (open) {
      setForm(
        material
          ? { ...material, enlaces: material.enlaces || [] }
          : { nombre: '', tipo: 'pdf', url: '', videoType: '', enlaces: [] }
      )
      setNewLink({ nombre: '', url: '' })
    }
  }, [material, open])

  const handleUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    setUploading(true)
    try {
      const result = await uploadFile(subjectId, file, password)
      setForm((prev) => ({ ...prev, url: result.url, nombre: prev.nombre || file.name }))
      toast.success(`Archivo "${file.name}" subido correctamente.`)
    } catch (err) {
      toast.error(err.message)
    } finally {
      setUploading(false)
    }
  }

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
    if (!form.nombre.trim() || !form.url.trim()) return
    const result = { nombre: form.nombre, tipo: form.tipo, url: form.url }
    if (form.tipo === 'video' && form.videoType) {
      result.videoType = form.videoType
    }
    if (form.enlaces && form.enlaces.length > 0) {
      result.enlaces = form.enlaces
    }
    onSave(result)
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onClose={() => onOpenChange(false)}>
        <DialogHeader>
          <DialogTitle>{material ? 'Editar Material' : 'Agregar Material'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="m-nombre">Nombre</Label>
            <Input id="m-nombre" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} required />
          </div>

          <div className="space-y-2">
            <Label htmlFor="m-tipo">Tipo</Label>
            <select
              id="m-tipo"
              value={form.tipo}
              onChange={(e) => setForm({ ...form, tipo: e.target.value })}
              className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="pdf">PDF</option>
              <option value="video">Video</option>
              <option value="link">Link externo</option>
              <option value="code">Código fuente</option>
            </select>
          </div>

          {form.tipo === 'video' && (
            <div className="space-y-2">
              <Label htmlFor="m-vtype">Tipo de video</Label>
              <select
                id="m-vtype"
                value={form.videoType || ''}
                onChange={(e) => setForm({ ...form, videoType: e.target.value })}
                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="youtube">YouTube</option>
                <option value="drive">Google Drive</option>
                <option value="local">Video local</option>
              </select>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="m-url">URL</Label>
            <Input id="m-url" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="URL del recurso o ruta del archivo" />
          </div>

          <div className="space-y-2">
            <Label>O subir archivo</Label>
            <div className="flex gap-2">
              <Button type="button" variant="outline" onClick={() => fileRef.current?.click()} disabled={uploading} className="flex-1">
                {uploading ? <Loader2 className="h-4 w-4 mr-1 animate-spin" /> : <Upload className="h-4 w-4 mr-1" />}
                {uploading ? 'Subiendo...' : 'Seleccionar archivo'}
              </Button>
              <input
                ref={fileRef}
                type="file"
                className="hidden"
                onChange={handleUpload}
              />
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t">
            <Label className="flex items-center gap-2">
              <LinkIcon className="h-4 w-4" />
              Enlaces adicionales (opcional)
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
                placeholder="Nombre del enlace"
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
            <Button type="submit" disabled={!form.nombre.trim() || !form.url.trim()}>Guardar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
