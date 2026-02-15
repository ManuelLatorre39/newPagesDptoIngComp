import { useState, useEffect, useRef } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/context/AuthContext'
import { uploadFile } from '@/services/api'
import { toast } from 'sonner'
import { Plus, Trash2, Upload, Loader2, X, Link as LinkIcon } from 'lucide-react'

export default function EditTPModal({ open, onOpenChange, subjectId, tp, onSave }) {
  const [form, setForm] = useState({ nombre: '', materiales: [] })
  const [uploading, setUploading] = useState(false)
  const [newLinks, setNewLinks] = useState({}) // { materialIndex: { nombre: '', url: '' } }
  const fileRef = useRef(null)
  const uploadTargetRef = useRef(null)
  const { password } = useAuth()

  useEffect(() => {
    if (open) {
      setForm(
        tp
          ? { nombre: tp.nombre || '', materiales: tp.materiales ? tp.materiales.map((m) => ({ ...m, enlaces: m.enlaces || [] })) : [] }
          : { nombre: '', materiales: [] }
      )
      setNewLinks({})
    }
  }, [tp, open])

  const addMaterial = () => {
    setForm((prev) => ({
      ...prev,
      materiales: [...prev.materiales, { nombre: '', url: '', tipo: 'pdf', enlaces: [] }],
    }))
  }

  const removeMaterial = (i) => {
    setForm((prev) => ({
      ...prev,
      materiales: prev.materiales.filter((_, idx) => idx !== i),
    }))
  }

  const updateMaterial = (i, field, value) => {
    setForm((prev) => {
      const materiales = [...prev.materiales]
      materiales[i] = { ...materiales[i], [field]: value }
      return { ...prev, materiales }
    })
  }

  const addLinkToMaterial = (matIdx) => {
    const link = newLinks[matIdx]
    if (!link || !link.nombre.trim() || !link.url.trim()) return
    
    setForm((prev) => {
      const materiales = [...prev.materiales]
      materiales[matIdx] = {
        ...materiales[matIdx],
        enlaces: [...(materiales[matIdx].enlaces || []), { ...link }],
      }
      return { ...prev, materiales }
    })
    
    setNewLinks((prev) => ({ ...prev, [matIdx]: { nombre: '', url: '' } }))
  }

  const removeLinkFromMaterial = (matIdx, linkIdx) => {
    setForm((prev) => {
      const materiales = [...prev.materiales]
      materiales[matIdx] = {
        ...materiales[matIdx],
        enlaces: materiales[matIdx].enlaces.filter((_, i) => i !== linkIdx),
      }
      return { ...prev, materiales }
    })
  }

  const updateNewLink = (matIdx, field, value) => {
    setNewLinks((prev) => ({
      ...prev,
      [matIdx]: { ...(prev[matIdx] || { nombre: '', url: '' }), [field]: value },
    }))
  }

  const handleUpload = async (e) => {
    const file = e.target.files?.[0]
    const idx = uploadTargetRef.current
    if (!file || idx === null) return
    setUploading(true)
    try {
      const result = await uploadFile(subjectId, file, password)
      updateMaterial(idx, 'url', result.url)
      if (!form.materiales[idx].nombre) updateMaterial(idx, 'nombre', file.name)
      toast.success(`Archivo "${file.name}" subido.`)
    } catch (err) {
      toast.error(err.message)
    } finally {
      setUploading(false)
      e.target.value = ''
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!form.nombre.trim()) return
    onSave({
      nombre: form.nombre,
      materiales: form.materiales.filter((m) => m.nombre.trim() && m.url.trim()),
    })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onClose={() => onOpenChange(false)} className="max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{tp ? 'Editar Trabajo Práctico' : 'Agregar Trabajo Práctico'}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="tp-nombre">Nombre</Label>
            <Input id="tp-nombre" value={form.nombre} onChange={(e) => setForm({ ...form, nombre: e.target.value })} placeholder="TP0 - Entorno" required />
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Materiales</Label>
              <Button type="button" variant="ghost" size="sm" onClick={addMaterial}>
                <Plus className="h-3 w-3 mr-1" /> Agregar
              </Button>
            </div>
            {form.materiales.map((mat, i) => (
              <div key={i} className="space-y-2 p-3 rounded-md border bg-muted/30">
                <div className="flex gap-2">
                  <Input placeholder="Nombre" value={mat.nombre} onChange={(e) => updateMaterial(i, 'nombre', e.target.value)} className="flex-1" />
                  <Button type="button" variant="ghost" size="icon" className="text-destructive" onClick={() => removeMaterial(i)}>
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <div className="flex gap-2">
                  <Input placeholder="URL" value={mat.url} onChange={(e) => updateMaterial(i, 'url', e.target.value)} className="flex-1" />
                  <Button
                    type="button"
                    variant="outline"
                    size="icon"
                    disabled={uploading}
                    onClick={() => { uploadTargetRef.current = i; fileRef.current?.click() }}
                  >
                    {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                  </Button>
                </div>
                
                {/* Enlaces adicionales */}
                <div className="pl-2 pt-2 border-t space-y-2">
                  <Label className="text-xs flex items-center gap-1">
                    <LinkIcon className="h-3 w-3" />
                    Enlaces adicionales
                  </Label>
                  
                  {mat.enlaces && mat.enlaces.length > 0 && (
                    <div className="space-y-1">
                      {mat.enlaces.map((link, linkIdx) => (
                        <div key={linkIdx} className="flex items-center gap-2 p-1.5 rounded bg-background/50">
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-medium truncate">{link.nombre}</p>
                            <p className="text-xs text-muted-foreground truncate">{link.url}</p>
                          </div>
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 shrink-0"
                            onClick={() => removeLinkFromMaterial(i, linkIdx)}
                          >
                            <X className="h-3 w-3" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  )}
                  
                  <div className="flex gap-1">
                    <Input
                      placeholder="Nombre"
                      value={(newLinks[i] || {}).nombre || ''}
                      onChange={(e) => updateNewLink(i, 'nombre', e.target.value)}
                      className="flex-1 h-8 text-xs"
                    />
                    <Input
                      placeholder="URL"
                      value={(newLinks[i] || {}).url || ''}
                      onChange={(e) => updateNewLink(i, 'url', e.target.value)}
                      className="flex-1 h-8 text-xs"
                    />
                    <Button
                      type="button"
                      variant="outline"
                      size="icon"
                      className="h-8 w-8"
                      onClick={() => addLinkToMaterial(i)}
                      disabled={!newLinks[i]?.nombre?.trim() || !newLinks[i]?.url?.trim()}
                    >
                      <Plus className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <input ref={fileRef} type="file" className="hidden" onChange={handleUpload} />

          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancelar</Button>
            <Button type="submit">Guardar</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
