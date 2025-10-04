import { openDB } from 'idb'

const DB_NAME = 'wow-store'
const DB_VERSION = 1
const WL_STORE = 'wishlist'

async function getDB(){
  return openDB(DB_NAME, DB_VERSION, {
    upgrade(db){
      if(!db.objectStoreNames.contains(WL_STORE)){
        db.createObjectStore(WL_STORE)
      }
    }
  })
}

export async function getWishlistIds(){
  const db = await getDB()
  const ids = await db.get(WL_STORE, 'ids')
  return Array.isArray(ids) ? ids : []
}

export async function setWishlistIds(ids){
  const db = await getDB()
  await db.put(WL_STORE, Array.from(new Set(ids)), 'ids')
}
