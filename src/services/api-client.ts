import axios from 'axios'

export default axios.create({
    baseURL:'https://api.rawg.io/api',
    params:{
        key:'2435e8f754c6407888d926c69a2691be'
    }
})