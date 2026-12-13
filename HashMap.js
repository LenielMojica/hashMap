export class HashMap {
  constructor(loadFactor = 0.75, capacity = 16, buckets = new Array(capacity)) {
    this.loadFactor = loadFactor;
    this.capacity = capacity;
    this.buckets = buckets;
  }
  hash(key) {
    let hashCode = 0;

    const primeNumber = 31;
    for (let i = 0; i < key.length; i++) {
      hashCode = primeNumber * hashCode + key.charCodeAt(i);
    }

    return hashCode;
  }
  get(key) {
    const index = this.hash(key) % this.capacity;
    const bucket = this.buckets[index];
    let current = bucket;

    while (current != undefined) {
      if (current.key === key) {
        return current.value;
      }
      current = current.nextNode;
    }

    return undefined;
  }
  set(key, value) {
    if (this.get(key) != undefined) {
      const index = this.hash(key) % this.capacity;
      const bucket = this.buckets[index];
      let current = bucket;

      if (current != undefined) {
        if (current.key === key) {
          current.value = value;
        }
      }
    }
    let bucket = this.hash(key) % this.capacity;
    this.buckets[bucket] = { key: key, value: value };

    return bucket;
  }
  has(key) {
    const value = this.get(key);
    if (value != undefined) {
      return true;
    }
    return false;
  }
  remove(key) {
    if (this.has(key)) {
      const index = this.hash(key) % this.capacity;
      const bucket = this.buckets[index];

      let current = bucket;
      let previous = null;
      while (current != undefined) {
        if (bucket.key === key) {
          bucket = bucket.nextNode;
        }
        if (current.nextNode.key === key || current.key === key) {
          current.nextNode = current.nextNode.nextNode;
        }
        previous = current;
        current = current.nextNode;
      }
    }
  }
}
