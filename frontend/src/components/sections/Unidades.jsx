import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Plus, Pencil, Trash2, BookOpen, ChevronDown,
  FileText, Video, Link as LinkIcon, Code, ExternalLink,
  Eye, EyeOff, GripVertical
} from 'lucide-react'
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

const TYPE_ICONS = {
  pdf: FileText,
  video: Video,
  link: LinkIcon,
  code: Code,
}

function SortableItem({ id, children, className }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id })
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }
  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      className={`${className || ''}${isDragging ? ' opacity-50 z-10 relative' : ''}`}
    >
      {children(listeners)}
    </div>
  )
}

export default function Unidades({
  unidades, isAdmin,
  onAddUnit, onEditUnit, onDeleteUnit,
  onAddMaterial, onEditMaterial, onDeleteMaterial,
  onPlayVideo,
  onToggleUnitVisibility, onToggleMaterialVisibility,
  onReorderUnits, onReorderMaterials,
}) {
  const [openUnit, setOpenUnit] = useState(null)

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  // Filter hidden units for non-admin users
  const visibleUnidades = isAdmin ? unidades : unidades.filter((u) => u.visible !== false)

  if (!visibleUnidades.length && !isAdmin) return null

  const toggle = (idx) => setOpenUnit((prev) => (prev === idx ? null : idx))

  // Map visible index to original index for non-admin
  const getOriginalIndex = (visibleIdx) => {
    if (isAdmin) return visibleIdx
    let count = -1
    for (let i = 0; i < unidades.length; i++) {
      if (unidades[i].visible !== false) count++
      if (count === visibleIdx) return i
    }
    return visibleIdx
  }

  const unitIds = visibleUnidades.map((_, vi) => `unit-${getOriginalIndex(vi)}`)

  const handleDragEnd = (event) => {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const activeId = String(active.id)
    const overId = String(over.id)

    if (activeId.startsWith('unit-') && overId.startsWith('unit-')) {
      const oldIdx = parseInt(activeId.replace('unit-', ''))
      const newIdx = parseInt(overId.replace('unit-', ''))
      onReorderUnits?.(oldIdx, newIdx)
    } else if (activeId.startsWith('mat-') && overId.startsWith('mat-')) {
      const activeMatch = activeId.match(/^mat-(\d+)-(\d+)$/)
      const overMatch = overId.match(/^mat-(\d+)-(\d+)$/)
      if (activeMatch && overMatch && activeMatch[1] === overMatch[1]) {
        onReorderMaterials?.(parseInt(activeMatch[1]), parseInt(activeMatch[2]), parseInt(overMatch[2]))
      }
    }
  }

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
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={unitIds} strategy={verticalListSortingStrategy}>
            {visibleUnidades.map((unit, vi) => {
              const i = getOriginalIndex(vi)
              const isOpen = openUnit === i
              const unitHidden = unit.visible === false

              const allMats = unit.materiales || []
              const displayMats = isAdmin ? allMats : allMats.filter((m) => m.visible !== false)
              const getMatOrigIdx = (visIdx) => {
                if (isAdmin) return visIdx
                let count = -1
                for (let k = 0; k < allMats.length; k++) {
                  if (allMats[k].visible !== false) count++
                  if (count === visIdx) return k
                }
                return visIdx
              }
              const matIds = displayMats.map((_, vj) => `mat-${i}-${getMatOrigIdx(vj)}`)

              return (
                <SortableItem key={unitIds[vi]} id={unitIds[vi]} className={`border-b last:border-0${unitHidden ? ' opacity-50' : ''}`}>
                  {(dragListeners) => (
                    <>
                      <div className="flex items-center">
                        {isAdmin && (
                          <div {...dragListeners} className="cursor-grab active:cursor-grabbing p-1 text-muted-foreground hover:text-foreground touch-none self-center">
                            <GripVertical className="h-4 w-4" />
                          </div>
                        )}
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
                            {isAdmin && unitHidden && (
                              <Badge variant="outline" className="text-xs text-muted-foreground">Oculta</Badge>
                            )}
                          </span>
                          <ChevronDown
                            className={`h-4 w-4 shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                          />
                        </button>
                        {isAdmin && (
                          <div className="flex gap-1 ml-2">
                            <Button
                              variant="ghost"
                              size="icon"
                              className={`h-7 w-7${unitHidden ? ' text-muted-foreground' : ''}`}
                              onClick={() => onToggleUnitVisibility(i)}
                              title={unitHidden ? 'Mostrar unidad' : 'Ocultar unidad'}
                            >
                              {unitHidden ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                            </Button>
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
                            {displayMats.length === 0 ? (
                              <p className="text-sm text-muted-foreground">Sin materiales aún.</p>
                            ) : (
                              <SortableContext items={matIds} strategy={verticalListSortingStrategy}>
                                <div className="space-y-1">
                                  {displayMats.map((mat, vj) => {
                                    const j = getMatOrigIdx(vj)
                                    const Icon = TYPE_ICONS[mat.tipo] || FileText
                                    const isVideo = mat.tipo === 'video'
                                    const hasLinks = mat.enlaces && mat.enlaces.length > 0
                                    const matHidden = mat.visible === false

                                    return (
                                      <SortableItem key={matIds[vj]} id={matIds[vj]} className={`py-1.5 group${matHidden ? ' opacity-50' : ''}`}>
                                        {(matDragListeners) => (
                                          <>
                                            <div className="flex items-center justify-between">
                                              <div className="flex items-center gap-1">
                                                {isAdmin && (
                                                  <div {...matDragListeners} className="cursor-grab active:cursor-grabbing p-0.5 text-muted-foreground hover:text-foreground touch-none">
                                                    <GripVertical className="h-3 w-3" />
                                                  </div>
                                                )}
                                                {isVideo ? (
                                                  <button
                                                    onClick={() => onPlayVideo(mat.url, mat.videoType, mat.nombre)}
                                                    className="flex items-center gap-2 text-sm text-primary hover:underline cursor-pointer"
                                                  >
                                                    <Icon className="h-4 w-4" />
                                                    {mat.nombre}
                                                    {isAdmin && matHidden && (
                                                      <Badge variant="outline" className="text-xs text-muted-foreground">Oculto</Badge>
                                                    )}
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
                                                    {isAdmin && matHidden && (
                                                      <Badge variant="outline" className="text-xs text-muted-foreground ml-1">Oculto</Badge>
                                                    )}
                                                    <ExternalLink className="h-3 w-3" />
                                                  </a>
                                                )}
                                              </div>
                                              {isAdmin && (
                                                <div className="flex gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                                  <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className={`h-6 w-6${matHidden ? ' text-muted-foreground' : ''}`}
                                                    onClick={() => onToggleMaterialVisibility(i, j)}
                                                    title={matHidden ? 'Mostrar material' : 'Ocultar material'}
                                                  >
                                                    {matHidden ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                                                  </Button>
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
                                          </>
                                        )}
                                      </SortableItem>
                                    )
                                  })}
                                </div>
                              </SortableContext>
                            )}
                          </div>
                        </div>
                      )}
                    </>
                  )}
                </SortableItem>
              )
            })}
          </SortableContext>
        </DndContext>
      </CardContent>
    </Card>
  )
}
