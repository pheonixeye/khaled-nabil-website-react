import { useState, useEffect } from 'react';
import pb from '../lib/pocketbase';
import type { RecordModel } from 'pocketbase';

export function useArticles(page = 1, perPage = 9) {
  const [articles, setArticles] = useState<RecordModel[]>([]);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    pb.collection('articles')
      .getList(page, perPage, {
        sort: '-created',
        filter: 'published = true',
      })
      .then(result => {
        setArticles(result.items);
        setTotalPages(result.totalPages);
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [page, perPage]);

  return { articles, totalPages, loading };
}

export function useLatestArticles(limit = 3) {
  const [articles, setArticles] = useState<RecordModel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    pb.collection('articles')
      .getList(1, limit, {
        sort: '-created',
        filter: 'published = true',
      })
      .then(result => setArticles(result.items))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [limit]);

  return { articles, loading };
}

export function useArticle(slug: string) {
  const [article, setArticle] = useState<RecordModel | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    pb.collection('articles')
      .getFirstListItem(`slug = "${slug}"`)
      .then(setArticle)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [slug]);

  return { article, loading };
}

export function useCaseReports() {
  const [cases, setCases] = useState<RecordModel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    pb.collection('case_reports')
      .getFullList({ sort: '-created' })
      .then(setCases)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return { cases, loading };
}

export function useLatestCases(limit = 4) {
  const [cases, setCases] = useState<RecordModel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    pb.collection('case_reports')
      .getList(1, limit, { sort: '-created' })
      .then(result => setCases(result.items))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [limit]);

  return { cases, loading };
}

export function useBranches() {
  const [branches, setBranches] = useState<RecordModel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    pb.collection('branches')
      .getFullList()
      .then(setBranches)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return { branches, loading };
}

export function useServices() {
  const [services, setServices] = useState<RecordModel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    pb.collection('services')
      .getFullList({
        sort: 'order',
        filter: 'active = true',
      })
      .then(setServices)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return { services, loading };
}

export async function submitAppointment(data: {
  full_name: string;
  email: string;
  phone: string;
  preferred_date?: string;
  service: string;
  branch?: string;
  message?: string;
}) {
  return pb.collection('appointments').create(data);
}

export function getPBFileUrl(record: RecordModel, filename: string) {
  return pb.files.getURL(record, filename);
}

export function useHeroSlides() {
  const [slides, setSlides] = useState<RecordModel[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    pb.collection('hero_slides')
      .getFullList({
        sort: 'order',
        filter: 'active = true',
      })
      .then(setSlides)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return { slides, loading };
}
