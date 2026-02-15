import { useState, useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/context/AuthContext'
import { uploadFile } from '@/services/api'
import { Upload, X, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

export default function EditSubjectModal({ open, onOpenChange, data, subjectId, onSave }) {
  const { password } = useAuth()
  const [form, setForm] = useState({})
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    if (data && open) {
      setForm({
        titulo: data.titulo || '',
        universidad: data.universidad || '',
        facultad: data.facultad || '',
        imagen: data.imagen || '',
        frase: data.frase || '',
        cita: data.cita || '',
        telegram: data.telegram || '',
        horarios: data.horarios || '',
        infoExtra: data.infoExtra || '',
      })
    }
  }, [data, open])

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleImageUpload = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validar tipo de archivo
    if (!file.type.startsWith('image/')) {
      toast.error('Por favor seleccioná un archivo de imagen válido.')
      return
    }

    // Validar tamaño (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      toast.error('La imagen no puede superar los 5MB.')
      return
    }

    setUploading(true)
    try {
      const result = await uploadFile(subjectId, file, password)
      setForm((prev) => ({ ...prev, imagen: result.url }))
      toast.success('Imagen subida correctamente.')
    } catch (err) {
      toast.error(err.message || 'Error al subir la imagen.')
    } finally {
      setUploading(false)
    }
  }

  const handleRemoveImage = () => {
    setForm((prev) => ({ ...prev, imagen: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({ ...data, ...form })
    onOpenChange(false)
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onClose={() => onOpenChange(false)} className="max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Editar Datos Generales</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="titulo">Título</Label>
            <Input id="titulo" value={form.titulo || ''} onChange={handleChange('titulo')} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="universidad">Universidad</Label>
              <Input id="universidad" value={form.universidad || ''} onChange={handleChange('universidad')} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="facultad">Facultad</Label>
              <Input id="facultad" value={form.facultad || ''} onChange={handleChange('facultad')} />
            </div>
          </div>
          <div className="space-y-2">
            <Label>Imagen de fondo (header y card)</Label>
            {form.imagen ? (
              <div className="space-y-2">
                <div className="relative w-full h-32 rounded-lg border border-border overflow-hidden bg-muted">
                  <img
                    src={form.imagen}
                    alt="Preview"
                    className="w-full h-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={handleRemoveImage}
                    className="absolute top-2 right-2 h-6 w-6 rounded-full bg-destructive text-destructive-foreground flex items-center justify-center hover:bg-destructive/90 transition-colors"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
                <p className="text-xs text-muted-foreground">{form.imagen}</p>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Input
                  id="image-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploading}
                  className="hidden"
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => document.getElementById('image-upload')?.click()}
                  disabled={uploading}
                  className="w-full"
                >
                  {uploading ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Subiendo...
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4 mr-2" />
                      Seleccionar imagen
                    </>
                  )}
                </Button>
              </div>
            )}
            <p className="text-xs text-muted-foreground">Tamaño máximo: 5MB. Formatos: JPG, PNG, WebP</p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="frase">Frase</Label>
            <Input id="frase" value={form.frase || ''} onChange={handleChange('frase')} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="cita">Cita</Label>
            <Textarea id="cita" value={form.cita || ''} onChange={handleChange('cita')} rows={2} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="telegram">Link de Telegram</Label>
            <Input id="telegram" value={form.telegram || ''} onChange={handleChange('telegram')} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="horarios">Horarios</Label>
            <Textarea id="horarios" value={form.horarios || ''} onChange={handleChange('horarios')} rows={3} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="infoExtra">Información adicional</Label>
            <Textarea id="infoExtra" value={form.infoExtra || ''} onChange={handleChange('infoExtra')} rows={2} />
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
