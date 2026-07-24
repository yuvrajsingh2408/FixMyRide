# FixMyRide Enterprise Deployment & Disaster Recovery Guide

This guide details steps to deploy the FixMyRide application cluster to cloud environments and perform scheduled database recovery restoration snapshots.

---

## 1. Production Hosting Blueprint (Vercel & Render)

### Frontend (Vercel Deployment)
1. Fork or upload the repository to GitHub.
2. Link the repository to Vercel dashboard.
3. Vercel will automatically read `vercel.json` for headers and URL rewrites.
4. Deploy code changes using standard main branch triggers.

### Backend (Render Deployment)
1. Navigate to Render console dashboard.
2. Select "New" -> "Blueprint".
3. Connect the repository. Render reads `render.yaml` automatically to spin up:
   - Backend web servers nodes.
   - Private Redis Cache instances.
4. Set required database connection passwords under environment settings.

---

## 2. Docker Compose Deployment

To provision the server nodes, load-balancing Nginx, and Redis cache containers locally or on a VPS:
```bash
# Build and run containers in background
docker-compose -f docker-compose.prod.yml up --build -d

# Verify all services are online
docker-compose -f docker-compose.prod.yml ps
```

---

## 3. Kubernetes Multi-Node Provisioning

To deploy the cluster configurations to standard K8s clouds:
```bash
# Create target production namespaces
kubectl apply -f k8s/namespace.yaml

# Apply ConfigMaps and secure secrets variables
kubectl apply -f k8s/configmap.yaml
kubectl apply -f k8s/secret.yaml

# Apply persistent volumes mounts
kubectl apply -f k8s/persistent-volume.yaml

# Mount deployments and scaling services
kubectl apply -f k8s/deployment.yaml
kubectl apply -f k8s/service.yaml
kubectl apply -f k8s/ingress.yaml

# Launch Horizontal Pod Autoscalers rules
kubectl apply -f k8s/autoscaler.yaml
```

---

## 4. Disaster Recovery Backup & Restore Procedures

### Database Snapshot Backup (Mondodb Dump)
To export the complete databases snapshot:
```bash
mongodump --uri="mongodb+srv://admin:pass@cluster.mongodb.net/fixmyride_prod" --out=/backups/snapshot-$(date +%F)
```

### Database Restore rollback
To restore a snapshot in case of system failures:
```bash
mongorestore --uri="mongodb+srv://admin:pass@cluster.mongodb.net/fixmyride_prod" --drop /backups/snapshot-2026-07-19
```

### Redis cache flushing
To purge Redis session keys or cache structures:
```bash
redis-cli -h fmr-redis -a redis_password_prod flushall
```
