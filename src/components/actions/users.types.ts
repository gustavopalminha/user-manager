
export type getInput = {
    page?: number
    per_page?: number
}

export type User = {
    id: number
    email: string
    first_name: string
    last_name: string
    avatar: string
}

export type ReqResAPI = {
  page: number
  per_page: number
  total: number
  total_pages: number
  data: Array<User>
  support: {
    url: string
    text: string
  }
  _meta: {
    powered_by: string
    upgrade_url: string
    docs_url: string
    template_gallery: string
    message: string
    features: Array<string>
    upgrade_cta: string
  }
}