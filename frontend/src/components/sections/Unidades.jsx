import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Plus, Pencil, Trash2, BookOpen, ChevronDown,
  FileText, Video, Link as LinkIcon, Code, ExternalLink
} from 'lucide-react'

const TYPE_ICONS = {
  pdf: FileText,
  video: Video,
  link: LinkIcon,
  code: Code,
}

export default function Unidades({
  unidades, isAdmin,
  onAddUnit, onEditUnit, onDeleteUnit,
  onAddMaterial, onEditMaterial, onDeleteMaterial,
  onPlayVideo,
}) {
  const [openUnit, setOpenUnit] = useState(null)

  if (!unidades.length && !isAdmin) return null

  const toggle = (idx) => setOpenUnit((prev) => (prev === idx ? null : idx))

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="h-5 w-5 text-primary" />
            Material de Estudio
          </CardTitle>
          {isAdmin && (
            <Button variant="outline" size="sm" onClick={onAddUnit}>
              <Plus className="h-4 w-4 mr-1" />
              Agregar Unidad
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        {unidades.map((unit, i) => {
          const isOpen = openUnit === i
          return (
            <div key={i} className="border-b last:border-0">
              <div className="flex items-center">
                <button
                  type="button"
                  onClick={() => toggle(i)}
                  className="flex flex-1 items-center justify-between py-4 font-medium transition-all hover:underline cursor-pointer text-left"
                >
                  <span className="flex items-center gap-2">
                    <Badge variant="secondary" className="text-xs">
                      U{unit.numero}
                    </Badge>
                    {unit.titulo}
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </button>
                {isAdmin && (
                  <div className="flex gap-1 ml-2">
                    <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onEditUnit(i)}>
                      <Pencil className="h-3 w-3" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => onDeleteUnit(i)}>
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                )}
              </div>

              {isOpen && (
                <div className="pb-4 space-y-4">
                  {/* Temas */}
                  {unit.temas?.length > 0 && (
                    <div>
                      <h5 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                        Temas
                      </h5>
                      <ul className="list-disc list-inside text-sm space-y-1 text-muted-foreground">
                        {unit.temas.map((tema, j) => (
                          <li key={j}>{tema}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Materiales */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Materiales
                      </h5>
                      {isAdmin && (
                        <Button variant="ghost" size="sm" className="h-6 text-xs" onClick={() => onAddMaterial(i)}>
                          <Plus className="h-3 w-3 mr-1" /> Agregar
                        </Button>
                      )}
                    </div>
                    {(!unit.materiales || unit.materiales.length === 0) ? (
                      <p className="text-sm text-muted-foreground">Sin materiales aún.</p>
                    ) : (
                      <div className="space-y-1">
                        {unit.materiales.map((mat, j) => {
                          const Icon = TYPE_ICONS[mat.tipo] || FileText
                          const isVideo = mat.tipo === 'video'
                          const hasLinks = mat.enlaces && mat.enlaces.length > 0

                          return (
                            <div key={j} className="py-1.5 group">
                              <div className="flex items-center justify-between">
                                {isVideo ? (
                                  <button
                                    onClick={() => onPlayVideo(mat.url, mat.videoType, mat.nombre)}
                                    className="flex items-center gap-2 text-sm text-primary hover:underline cursor-pointer"
                                  >
                                    <Icon className="h-4 w-4" />
                                    {mat.nombre}
                                  </button>
                                ) : (
                                  <a
                                    href={mat.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 text-sm text-primary hover:underline"
                                  >
                                    <Icon className="h-4 w-4" />
                                    {mat.nombre}
                                    <ExternalLink className="h-3 w-3" />
                                  </a>
                                )}
                                {isAdmin && (
                                  <div className="flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Button variant="ghost" size="icon" className="h-6 w-6" onClick={() => onEditMaterial(i, j)}>
                                      <Pencil className="h-3 w-3" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="h-6 w-6 text-destructive" onClick={() => onDeleteMaterial(i, j)}>
                                      <Trash2 className="h-3 w-3" />
                                    </Button>
                                  </div>
                                )}
                              </div>
                              {/* Enlaces adicionales */}
                              {hasLinks && (
                                <div className="ml-6 mt-1 space-y-0.5">
                                  {mat.enlaces.map((link, k) => (
                                    <a
                                      key={k}
                                      href={link.url}
                                      target="_blank"
                                      rel="noopener noreferrer"
                                      className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors"
                                    >
                                      <LinkIcon className="h-3 w-3" />
                                      {link.nombre}
                                      <ExternalLink className="h-2.5 w-2.5" />
                                    </a>
                                  ))}
                                </div>
                              )}
                            </div>
                          )
                        })}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
