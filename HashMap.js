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
    let index = this.hash(key) % this.capacity;
    const bucket = this.buckets[index];
    let current = bucket;
    let previous = null;
    if (current != undefined) {
      while (current != undefined || current != null) {
        if (current.key === key) {
          current.value = value;

          return;
        }
        previous = current;
        current = current.nextNode;
      }
      previous.nextNode = {
        key: key,
        value: value,
        nextNode: null,
      };
      this.grow();
      return;
    }
    this.buckets[index] = { key: key, value: value, nextNode: null };
    this.grow();
    return index;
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
      let bucket = this.buckets[index];

      let current = bucket;
      let previous = null;
      while (current != undefined) {
        if (current.key === key) {
          if (previous != null) {
            previous.nextNode = current.nextNode;
            return true;
          }
          this.buckets[index] = current.nextNode;
          return true;
        }

        previous = current;
        current = current.nextNode;
      }
    }
    return false;
  }
  length() {
    let count = 0;

    for (let bucket of this.buckets) {
      let current = bucket;

      while (current != null && current != undefined) {
        count++;
        current = current.nextNode;
      }
    }
    return count;
  }
  clear() {
    for (let i = 0; i < this.buckets.length; i++) {
      this.buckets[i] = undefined;
    }
    return;
  }
  keys() {
    let keys = [];
    for (let bucket of this.buckets) {
      let current = bucket;

      while (current != null && current != undefined) {
        keys.push(current.key);
        current = current.nextNode;
      }
    }
    return keys;
  }
  values() {
    let values = [];
    for (let bucket of this.buckets) {
      let current = bucket;

      while (current != null && current != undefined) {
        values.push(current.value);
        current = current.nextNode;
      }
    }
    return values;
  }
  entries() {
    let entries = [];
    for (let bucket of this.buckets) {
      let current = bucket;

      while (current != null && current != undefined) {
        entries.push([current.key, current.value]);
        current = current.nextNode;
      }
    }
    return entries;
  }
  grow() {
    let limit = this.capacity * this.loadFactor;
    if (this.length() > limit) {
      const newMap = new HashMap(this.loadFactor, this.capacity * 2);
      for (let entrie of this.entries()) {
        newMap.set(entrie[0], entrie[1]);
      }
      this.buckets = newMap.buckets;
      this.capacity = newMap.capacity;
    }
  }
}
