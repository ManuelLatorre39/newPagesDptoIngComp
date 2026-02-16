import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Plus, Pencil, Trash2, FolderOpen, FileText, ExternalLink, Link as LinkIcon, Eye, EyeOff, GripVertical } from 'lucide-react'
import { DndContext, closestCenter, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy, useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'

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

export default function TrabajosPracticos({
  trabajosPracticos, isAdmin, onAdd, onEdit, onDelete,
  onToggleTPVisibility, onToggleTPMaterialVisibility,
  onReorderTPs, onReorderTPMaterials,
}) {
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } })
  )

  // Filter hidden TPs for non-admin users
  const visibleTPs = isAdmin ? trabajosPracticos : trabajosPracticos.filter((tp) => tp.visible !== false)

  if (!visibleTPs.length && !isAdmin) return null

  // Map visible index to original index
  const getOriginalIndex = (visibleIdx) => {
    if (isAdmin) return visibleIdx
    let count = -1
    for (let i = 0; i < trabajosPracticos.length; i++) {
      if (trabajosPracticos[i].visible !== false) count++
      if (count === visibleIdx) return i
    }
    return visibleIdx
  }

  const tpIds = visibleTPs.map((_, vi) => `tp-${getOriginalIndex(vi)}`)

  const handleDragEnd = (event) => {
    const { active, over } = event
    if (!over || active.id === over.id) return
    const activeId = String(active.id)
    const overId = String(over.id)

    if (activeId.startsWith('tp-') && !activeId.startsWith('tpmat-') && overId.startsWith('tp-') && !overId.startsWith('tpmat-')) {
      const oldIdx = parseInt(activeId.replace('tp-', ''))
      const newIdx = parseInt(overId.replace('tp-', ''))
      onReorderTPs?.(oldIdx, newIdx)
    } else if (activeId.startsWith('tpmat-') && overId.startsWith('tpmat-')) {
      const activeMatch = activeId.match(/^tpmat-(\d+)-(\d+)$/)
      const overMatch = overId.match(/^tpmat-(\d+)-(\d+)$/)
      if (activeMatch && overMatch && activeMatch[1] === overMatch[1]) {
        onReorderTPMaterials?.(parseInt(activeMatch[1]), parseInt(activeMatch[2]), parseInt(overMatch[2]))
      }
    }
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2">
            <FolderOpen className="h-5 w-5 text-primary" />
            Trabajos Prácticos
          </CardTitle>
          {isAdmin && (
            <Button variant="outline" size="sm" onClick={onAdd}>
              <Plus className="h-4 w-4 mr-1" />
              Agregar TP
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={tpIds} strategy={verticalListSortingStrategy}>
            <div className="space-y-4">
              {visibleTPs.map((tp, vi) => {
                const i = getOriginalIndex(vi)
                const tpHidden = tp.visible === false

                // Filter hidden materials for non-admin
                const allMats = tp.materiales || []
                const displayMateriales = isAdmin ? allMats : allMats.filter((m) => m.visible !== false)
                const getMatOrigIdx = (visIdx) => {
                  if (isAdmin) return visIdx
                  let count = -1
                  for (let k = 0; k < allMats.length; k++) {
                    if (allMats[k].visible !== false) count++
                    if (count === visIdx) return k
                  }
                  return visIdx
                }
                const matIds = displayMateriales.map((_, vj) => `tpmat-${i}-${getMatOrigIdx(vj)}`)

                return (
                  <SortableItem key={tpIds[vi]} id={tpIds[vi]} className={`p-3 rounded-lg bg-muted/50 group${tpHidden ? ' opacity-50' : ''}`}>
                    {(dragListeners) => (
                      <>
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2">
                            {isAdmin && (
                              <div {...dragListeners} className="cursor-grab active:cursor-grabbing p-0.5 text-muted-foreground hover:text-foreground touch-none">
                                <GripVertical className="h-4 w-4" />
                              </div>
                            )}
                            <h4 className="font-medium text-sm flex items-center gap-2">
                              {tp.nombre}
                              {isAdmin && tpHidden && (
                                <Badge variant="outline" className="text-xs text-muted-foreground">Oculto</Badge>
                              )}
                            </h4>
                          </div>
                          {isAdmin && (
                            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                              <Button
                                variant="ghost"
                                size="icon"
                                className={`h-7 w-7${tpHidden ? ' text-muted-foreground' : ''}`}
                                onClick={() => onToggleTPVisibility(i)}
                                title={tpHidden ? 'Mostrar TP' : 'Ocultar TP'}
                              >
                                {tpHidden ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                              </Button>
                              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => onEdit(i)}>
                                <Pencil className="h-3 w-3" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive" onClick={() => onDelete(i)}>
                                <Trash2 className="h-3 w-3" />
                              </Button>
                            </div>
                          )}
                        </div>
                        {displayMateriales.length > 0 ? (
                          <SortableContext items={matIds} strategy={verticalListSortingStrategy}>
                            <div className="space-y-2">
                              {displayMateriales.map((mat, vj) => {
                                const j = getMatOrigIdx(vj)
                                const matHidden = mat.visible === false
                                const hasLinks = mat.enlaces && mat.enlaces.length > 0
                                return (
                                  <SortableItem key={matIds[vj]} id={matIds[vj]} className={`flex items-center gap-1${matHidden ? ' opacity-50' : ''}`}>
                                    {(matDragListeners) => (
                                      <>
                                        {isAdmin && (
                                          <div {...matDragListeners} className="cursor-grab active:cursor-grabbing p-0.5 text-muted-foreground hover:text-foreground touch-none">
                                            <GripVertical className="h-3 w-3" />
                                          </div>
                                        )}
                                        <a
                                          href={mat.url}
                                          target="_blank"
                                          rel="noopener noreferrer"
                                          className="inline-flex items-center gap-1 text-xs text-primary hover:underline bg-background px-2 py-1 rounded"
                                        >
                                          <FileText className="h-3 w-3" />
                                          {mat.nombre}
                                          <ExternalLink className="h-3 w-3" />
                                        </a>
                                        {isAdmin && matHidden && (
                                          <Badge variant="outline" className="text-xs text-muted-foreground">Oculto</Badge>
                                        )}
                                        {isAdmin && (
                                          <Button
                                            variant="ghost"
                                            size="icon"
                                            className={`h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity${matHidden ? ' text-muted-foreground' : ''}`}
                                            onClick={() => onToggleTPMaterialVisibility(i, j)}
                                            title={matHidden ? 'Mostrar material' : 'Ocultar material'}
                                          >
                                            {matHidden ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
                                          </Button>
                                        )}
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
                        ) : (
                          <p className="text-xs text-muted-foreground">Sin materiales.</p>
                        )}
                      </>
                    )}
                  </SortableItem>
                )
              })}
            </div>
          </SortableContext>
        </DndContext>
      </CardContent>
    </Card>
  )
}
