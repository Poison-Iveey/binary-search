class Node {
    constructor(data){
        this.data = data;
        this.left = null;
        this.right = null;   
    }
}

class Tree{
    constructor(array){
        this.root = this.buildTree(array);
    }

    buildTree(array){
        const sortedArray = [...new Set(array)].sort((a, b) => a-b);

        return this.buildingBalancedTree(sortedArray, 0, sortedArray.length - 1);
    }

    buildingBalancedTree(array, start, end){
        if(start > end){
            return null;
        }
        const mid = Math.floor((start + end) /2);
        const root = new Node (array[mid]);

        root.left = this.buildingBalancedTree(array, start, mid - 1);

        root.right = this.buildingBalancedTree(array, mid +1, end);

        return root;
    }

    includes(value, node = this.root) {
      if (node === null) {
       return false;
      }

     if (node.data === value) {
      return true;
     }

     if (value < node.data) {
      return this.includes(value, node.left);
     }

     return this.includes(value, node.right);
  }

  insert(value, node = this.root) {
  if (node === null) {
    return new Node(value);
  }

  if (value < node.data) {
    node.left = this.insert(value, node.left);
  } else if (value > node.data) {
    node.right = this.insert(value, node.right);
  }

  return node;
}

deleteItem(value, node = this.root) {
  if (node === null) {
    return null;
  }

  if (value < node.data) {
    node.left = this.deleteItem(value, node.left);
  } else if (value > node.data) {
    node.right = this.deleteItem(value, node.right);
  } else {

    // no child
    if (node.left === null && node.right === null) {
      return null;
    }

    // one child
    if (node.left === null) {
      return node.right;
    }

    if (node.right === null) {
      return node.left;
    }

    // two children
    let successor = node.right;

    while (successor.left !== null) {
      successor = successor.left;
    }

    node.data = successor.data;

    node.right = this.deleteItem(successor.data, node.right);
  }

  return node;
}

levelOrderForEach(callback) {
  if (!callback) {
    throw new Error("Callback is required");
  }

  const queue = [];

  queue.push(this.root);

  while (queue.length > 0) {
    const current = queue.shift();

    callback(current.data);

    if (current.left !== null) {
      queue.push(current.left);
    }

    if (current.right !== null) {
      queue.push(current.right);
    }
  }

  tree.levelOrderForEach((value) => console.log(value));
};

inOrderForEach(callback, node = this.root) {
  if (!callback) {
    throw new Error("Callback is required");
  }

  if (node === null) {
    return;
  }

  this.inOrderForEach(callback, node.left);

  callback(node.data);

  this.inOrderForEach(callback, node.right);
}

preOrderForEach(callback, node = this.root) {
  if (!callback) {
    throw new Error("Callback is required");
  }

  if (node === null) {
    return;
  }

  callback(node.data);

  this.preOrderForEach(callback, node.left);

  this.preOrderForEach(callback, node.right);
}

postOrderForEach(callback, node = this.root) {
  if (!callback) {
    throw new Error("Callback is required");
  }

  if (node === null) {
    return;
  }

  this.postOrderForEach(callback, node.left);

  this.postOrderForEach(callback, node.right);

  callback(node.data);
}

height(value) {
  const node = this.findNode(value);

  if (!node) {
    return undefined;
  }

  const getHeight = (current) => {
    if (current === null) {
      return -1;
    }

    const leftHeight = getHeight(current.left);
    const rightHeight = getHeight(current.right);

    return Math.max(leftHeight, rightHeight) + 1;
  };

  return getHeight(node);
}


findNode(value, node = this.root) {
  if (node === null) {
    return null;
  }

  if (node.data === value) {
    return node;
  }

  if (value < node.data) {
    return this.findNode(value, node.left);
  }

  return this.findNode(value, node.right);
}

depth(value, node = this.root, depthCount = 0) {
  if (node === null) {
    return undefined;
  }

  if (node.data === value) {
    return depthCount;
  }

  if (value < node.data) {
    return this.depth(value, node.left, depthCount + 1);
  }

  return this.depth(value, node.right, depthCount + 1);
}

isBalanced(node = this.root) {
  if (node === null) {
    return true;
  }

  const leftHeight = this.getNodeHeight(node.left);
  const rightHeight = this.getNodeHeight(node.right);

  const difference = Math.abs(leftHeight - rightHeight);

  return (
    difference <= 1 &&
    this.isBalanced(node.left) &&
    this.isBalanced(node.right)
  );
}

getNodeHeight(node) {
  if (node === null) {
    return -1;
  }

  return (
    Math.max(
      this.getNodeHeight(node.left),
      this.getNodeHeight(node.right)
    ) + 1
  );
}

rebalance() {
  const values = [];

  this.inOrderForEach((value) => values.push(value));

  this.root = this.buildTree(values);
}

};

const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null) {
    return;
  }

  if (node.right !== null) {
    prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  }

  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);

  if (node.left !== null) {
    prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
  }
};


function randomArray(size = 10) {
  return Array.from(
    { length: size },
    () => Math.floor(Math.random() * 100)
  );
}

const numbers = randomArray();

const tree = new Tree(numbers);

console.log("Balanced:", tree.isBalanced());

console.log("Level Order:");
tree.levelOrderForEach((value) => console.log(value));

console.log("Pre Order:");
tree.preOrderForEach((value) => console.log(value));

console.log("Post Order:");
tree.postOrderForEach((value) => console.log(value));

console.log("In Order:");
tree.inOrderForEach((value) => console.log(value));

tree.insert(101);
tree.insert(150);
tree.insert(200);

console.log("Balanced after inserting large numbers:");
console.log(tree.isBalanced());

tree.rebalance();

console.log("Balanced after rebalance:");
console.log(tree.isBalanced());

console.log("Level Order After Rebalance:");
tree.levelOrderForEach((value) => console.log(value));