import { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useAuth } from '@/context/AuthContext'
import { toast } from 'sonner'
import { Loader2 } from 'lucide-react'

export default function LoginModal({ open, onOpenChange }) {
  const [pwd, setPwd] = useState('')
  const { login, verifying } = useAuth()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!pwd.trim()) return

    const success = await login(pwd)
    if (success) {
      toast.success('Modo admin activado.')
      setPwd('')
      onOpenChange(false)
    } else {
      toast.error('Contraseña incorrecta.')
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent onClose={() => onOpenChange(false)}>
        <DialogHeader>
          <DialogTitle>Acceso de Administrador</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit}>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="admin-password">Contraseña</Label>
              <Input
                id="admin-password"
                type="password"
                placeholder="Ingresá la contraseña de admin"
                value={pwd}
                onChange={(e) => setPwd(e.target.value)}
                autoFocus
              />
            </div>
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>
              Cancelar
            </Button>
            <Button type="submit" disabled={verifying || !pwd.trim()}>
              {verifying && <Loader2 className="h-4 w-4 mr-1 animate-spin" />}
              Ingresar
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
