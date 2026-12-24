export type PageId = 'dashboard' | 'pilotos' | 'equipes' |'corridas'| 'analises'

export interface NavItem{
    id: PageId
    label:string
    description:string
}