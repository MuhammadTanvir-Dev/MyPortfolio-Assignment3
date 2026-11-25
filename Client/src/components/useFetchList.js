import { useState, useEffect } from 'react';
import api, { errMsg } from '../api/api';

export default function useFetchList(endpoint) {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        let active = true;
        api.get(endpoint)
            .then((res) => { if (active) setItems(res.data); })
            .catch((err) => { if (active) setError(errMsg(err, 'Unable to load data.')); })
            .finally(() => { if (active) setLoading(false); });
        return () => { active = false; };
    }, [endpoint]);

    return { items, loading, error };
}
